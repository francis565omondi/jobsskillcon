-- Data Deletion System Setup (Fixed Version)
-- This script creates the necessary tables and functions for managing data deletion requests

-- 1. Data Deletion Requests Table
CREATE TABLE IF NOT EXISTS data_deletion_requests (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(50),
    account_type VARCHAR(50) NOT NULL CHECK (account_type IN ('job-seeker', 'employer', 'both', 'visitor')),
    reason TEXT NOT NULL,
    backup_data_requested BOOLEAN DEFAULT FALSE,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'verified', 'processing', 'completed', 'cancelled', 'rejected')),
    priority VARCHAR(20) DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    estimated_completion_date TIMESTAMP WITH TIME ZONE,
    actual_completion_date TIMESTAMP WITH TIME ZONE,
    admin_notes TEXT,
    verification_method VARCHAR(50),
    verification_date TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    processed_by UUID REFERENCES auth.users(id),
    processed_at TIMESTAMP WITH TIME ZONE
);

-- 2. Data Deletion Processing Log
CREATE TABLE IF NOT EXISTS data_deletion_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    deletion_request_id UUID REFERENCES data_deletion_requests(id) ON DELETE CASCADE,
    action VARCHAR(100) NOT NULL,
    status VARCHAR(50) NOT NULL,
    details TEXT,
    data_types_processed TEXT[],
    records_deleted INTEGER DEFAULT 0,
    processing_time_ms INTEGER,
    error_message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    processed_by UUID REFERENCES auth.users(id)
);

-- 3. Data Deletion Templates (for different user types)
CREATE TABLE IF NOT EXISTS data_deletion_templates (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    template_name VARCHAR(100) NOT NULL,
    account_type VARCHAR(50) NOT NULL,
    description TEXT,
    tables_to_delete TEXT[] NOT NULL,
    conditions TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Data Retention Policies
CREATE TABLE IF NOT EXISTS data_retention_policies (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    policy_name VARCHAR(100) NOT NULL,
    data_type VARCHAR(100) NOT NULL,
    retention_period_days INTEGER NOT NULL,
    legal_basis TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Insert default deletion templates
INSERT INTO data_deletion_templates (template_name, account_type, description, tables_to_delete, conditions) VALUES
('job_seeker_deletion', 'job-seeker', 'Complete deletion for job seekers', 
 ARRAY['profiles', 'job_applications', 'saved_jobs', 'user_activity_logs', 'notifications'], 
 'user_id = $1'),
('employer_deletion', 'employer', 'Complete deletion for employers', 
 ARRAY['profiles', 'jobs', 'job_applications', 'user_activity_logs', 'notifications'], 
 'user_id = $1'),
('both_accounts_deletion', 'both', 'Complete deletion for users with both account types', 
 ARRAY['profiles', 'jobs', 'job_applications', 'saved_jobs', 'user_activity_logs', 'notifications'], 
 'user_id = $1'),
('visitor_deletion', 'visitor', 'Deletion for website visitors without accounts', 
 ARRAY['user_activity_logs'], 
 'email = $1 OR ip_address = $2');

-- 6. Insert default retention policies
INSERT INTO data_retention_policies (policy_name, data_type, retention_period_days, legal_basis) VALUES
('job_applications', 'job_applications', 730, 'Employment records retention'),
('user_activity', 'user_activity_logs', 365, 'Analytics and security'),
('notifications', 'notifications', 90, 'Service delivery'),
('profiles', 'profiles', 0, 'Immediate deletion upon request'),
('jobs', 'jobs', 0, 'Immediate deletion upon request');

-- 7. Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_data_deletion_requests_user_id ON data_deletion_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_data_deletion_requests_status ON data_deletion_requests(status);
CREATE INDEX IF NOT EXISTS idx_data_deletion_requests_created_at ON data_deletion_requests(created_at);
CREATE INDEX IF NOT EXISTS idx_data_deletion_logs_request_id ON data_deletion_logs(deletion_request_id);
CREATE INDEX IF NOT EXISTS idx_data_deletion_logs_created_at ON data_deletion_logs(created_at);

-- 8. Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 9. Create triggers for updated_at
CREATE TRIGGER update_data_deletion_requests_updated_at 
    BEFORE UPDATE ON data_deletion_requests 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_data_deletion_templates_updated_at 
    BEFORE UPDATE ON data_deletion_templates 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_data_retention_policies_updated_at 
    BEFORE UPDATE ON data_retention_policies 
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 10. Create function to process data deletion
CREATE OR REPLACE FUNCTION process_data_deletion(deletion_request_id UUID, admin_user_id UUID)
RETURNS BOOLEAN AS $$
DECLARE
    request_record RECORD;
    template_record RECORD;
    table_name TEXT;
    deletion_query TEXT;
    start_time TIMESTAMP;
    end_time TIMESTAMP;
    records_affected INTEGER;
BEGIN
    -- Get deletion request details
    SELECT * INTO request_record FROM data_deletion_requests WHERE id = deletion_request_id;
    
    IF NOT FOUND THEN
        RAISE EXCEPTION 'Deletion request not found';
    END IF;
    
    -- Get appropriate template
    SELECT * INTO template_record FROM data_deletion_templates 
    WHERE account_type = request_record.account_type AND is_active = TRUE;
    
    IF NOT FOUND THEN
        RAISE EXCEPTION 'No deletion template found for account type: %', request_record.account_type;
    END IF;
    
    -- Update request status to processing
    UPDATE data_deletion_requests 
    SET status = 'processing', processed_by = admin_user_id, processed_at = NOW()
    WHERE id = deletion_request_id;
    
    -- Process each table in the template
    FOREACH table_name IN ARRAY template_record.tables_to_delete
    LOOP
        start_time := NOW();
        
        -- Build deletion query with proper parameter handling
        IF template_record.conditions LIKE '%$1%' AND template_record.conditions LIKE '%$2%' THEN
            -- For visitor deletion with email and ip_address
            deletion_query := format('DELETE FROM %I WHERE %s', table_name, template_record.conditions);
            EXECUTE deletion_query USING request_record.email, request_record.email; -- Using email for both parameters
        ELSIF template_record.conditions LIKE '%$1%' THEN
            -- For user_id based deletion
            deletion_query := format('DELETE FROM %I WHERE %s', table_name, template_record.conditions);
            EXECUTE deletion_query USING request_record.user_id;
        ELSE
            -- Fallback for simple conditions
            deletion_query := format('DELETE FROM %I WHERE %s', table_name, template_record.conditions);
            EXECUTE deletion_query;
        END IF;
        
        GET DIAGNOSTICS records_affected = ROW_COUNT;
        
        end_time := NOW();
        
        -- Log the deletion
        INSERT INTO data_deletion_logs (
            deletion_request_id, action, status, details, 
            data_types_processed, records_deleted, processing_time_ms,
            processed_by
        ) VALUES (
            deletion_request_id, 
            'DELETE_FROM_' || upper(table_name), 
            'SUCCESS',
            format('Deleted %s records from %s', records_affected, table_name),
            ARRAY[table_name],
            records_affected,
            EXTRACT(EPOCH FROM (end_time - start_time)) * 1000,
            admin_user_id
        );
    END LOOP;
    
    -- Update request status to completed
    UPDATE data_deletion_requests 
    SET status = 'completed', actual_completion_date = NOW()
    WHERE id = deletion_request_id;
    
    RETURN TRUE;
EXCEPTION
    WHEN OTHERS THEN
        -- Log error
        INSERT INTO data_deletion_logs (
            deletion_request_id, action, status, details, error_message, processed_by
        ) VALUES (
            deletion_request_id, 
            'PROCESS_DELETION', 
            'ERROR',
            'Failed to process data deletion',
            SQLERRM,
            admin_user_id
        );
        
        -- Update request status
        UPDATE data_deletion_requests 
        SET status = 'rejected', admin_notes = 'Processing failed: ' || SQLERRM
        WHERE id = deletion_request_id;
        
        RETURN FALSE;
END;
$$ LANGUAGE plpgsql;

-- 11. Create function to get deletion statistics
CREATE OR REPLACE FUNCTION get_deletion_statistics()
RETURNS TABLE (
    total_requests INTEGER,
    pending_requests INTEGER,
    processing_requests INTEGER,
    completed_requests INTEGER,
    cancelled_requests INTEGER,
    rejected_requests INTEGER,
    avg_processing_time_hours NUMERIC,
    requests_this_month INTEGER
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*)::INTEGER as total_requests,
        COUNT(*) FILTER (WHERE status = 'pending')::INTEGER as pending_requests,
        COUNT(*) FILTER (WHERE status = 'processing')::INTEGER as processing_requests,
        COUNT(*) FILTER (WHERE status = 'completed')::INTEGER as completed_requests,
        COUNT(*) FILTER (WHERE status = 'cancelled')::INTEGER as cancelled_requests,
        COUNT(*) FILTER (WHERE status = 'rejected')::INTEGER as rejected_requests,
        AVG(EXTRACT(EPOCH FROM (actual_completion_date - created_at)) / 3600)::NUMERIC as avg_processing_time_hours,
        COUNT(*) FILTER (WHERE created_at >= date_trunc('month', NOW()))::INTEGER as requests_this_month
    FROM data_deletion_requests;
END;
$$ LANGUAGE plpgsql;

-- 12. Enable Row Level Security
ALTER TABLE data_deletion_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_deletion_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_deletion_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_retention_policies ENABLE ROW LEVEL SECURITY;

-- 13. Create RLS policies with proper type casting
-- Users can only see their own deletion requests
CREATE POLICY "Users can view own deletion requests" ON data_deletion_requests
    FOR SELECT USING (auth.uid()::text = user_id::text);

-- Users can create their own deletion requests
CREATE POLICY "Users can create deletion requests" ON data_deletion_requests
    FOR INSERT WITH CHECK (auth.uid()::text = user_id::text);

-- Admins can view all deletion requests (users with admin role in profiles table)
CREATE POLICY "Admins can view all deletion requests" ON data_deletion_requests
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id::text = auth.uid()::text
            AND profiles.role = 'admin'
        )
    );

-- Admins can view all logs
CREATE POLICY "Admins can view all logs" ON data_deletion_logs
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id::text = auth.uid()::text
            AND profiles.role = 'admin'
        )
    );

-- Admins can manage templates and policies
CREATE POLICY "Admins can manage templates" ON data_deletion_templates
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id::text = auth.uid()::text
            AND profiles.role = 'admin'
        )
    );

CREATE POLICY "Admins can manage policies" ON data_retention_policies
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM profiles 
            WHERE profiles.id::text = auth.uid()::text
            AND profiles.role = 'admin'
        )
    );

-- Grant necessary permissions to authenticated users
GRANT SELECT, INSERT, UPDATE ON data_deletion_requests TO authenticated;
GRANT SELECT ON data_deletion_logs TO authenticated;
GRANT SELECT ON data_deletion_templates TO authenticated;
GRANT SELECT ON data_retention_policies TO authenticated;

-- Grant usage on sequences
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO authenticated; 