# Data Deletion System Setup Guide

## Overview
This guide will help you set up the comprehensive data deletion system for SkillConnect. The system includes user request management, admin processing, monitoring, and compliance features.

## Prerequisites
- Supabase project with admin access
- Next.js application running
- Database access to run SQL scripts

## Step 1: Database Setup

### 1.1 Run the SQL Script
1. Go to your Supabase dashboard
2. Navigate to the SQL Editor
3. Copy and paste the contents of `sql/setup_data_deletion_system.sql`
4. Execute the script

This script will create:
- `data_deletion_requests` table for tracking requests
- `data_deletion_logs` table for processing logs
- `data_deletion_templates` table for different user types
- `data_retention_policies` table for compliance
- Database functions for processing deletions
- Row Level Security (RLS) policies
- Indexes for performance

### 1.2 Verify Setup
After running the script, verify that:
- All tables are created successfully
- Functions are working properly
- RLS policies are in place

## Step 2: Application Features

### 2.1 User Features
The system now includes:

#### Data Deletion Request Page (`/data-deletion`)
- User-friendly form for requesting data deletion
- Account type selection (job-seeker, employer, both, visitor)
- Reason for deletion
- Backup data option
- 30-day processing timeline
- Request ID tracking

#### Dashboard Integration
- **Seeker Dashboard**: Shows user's deletion requests with status
- **Employer Dashboard**: Shows employer's deletion requests
- **Admin Dashboard**: Complete management interface

### 2.2 Admin Features
The admin dashboard (`/dashboard/admin/data-deletion`) includes:

#### Statistics Dashboard
- Total requests count
- Pending requests
- Processing requests
- Completed requests
- Average processing time
- Monthly request trends

#### Request Management
- View all deletion requests
- Filter by status (pending, verified, processing, completed, cancelled, rejected)
- Search by name, email, or reason
- Detailed request information
- Status updates
- Verification process
- Data processing

#### Processing Workflow
1. **Pending**: New request submitted
2. **Verified**: Admin verifies user identity
3. **Processing**: Data deletion in progress
4. **Completed**: Deletion finished
5. **Cancelled**: User cancelled request
6. **Rejected**: Request denied

## Step 3: API Endpoints

### 3.1 User Endpoints
- `POST /api/data-deletion` - Create deletion request
- `GET /api/data-deletion` - Get user's requests

### 3.2 Admin Endpoints
- `GET /api/data-deletion/admin?type=statistics` - Get statistics
- `GET /api/data-deletion/admin?type=pending_count` - Get pending count
- `GET /api/data-deletion/admin?type=by_status&status=pending` - Get requests by status
- `GET /api/data-deletion/admin?type=search&q=query` - Search requests
- `PUT /api/data-deletion/admin` - Update request status/process deletion

## Step 4: Processing Details

### 4.1 What Gets Deleted
Based on account type:

#### Job Seeker
- Profile information
- Job applications
- Saved jobs
- User activity logs
- Notifications

#### Employer
- Profile information
- Posted jobs
- Job applications
- User activity logs
- Notifications

#### Both Account Types
- All data from both categories

#### Visitor (No Account)
- User activity logs only

### 4.2 What Stays (Legal Requirements)
- Data required for legal compliance
- Anonymized analytics data
- Transaction records (for tax purposes)
- Fraud prevention data
- Law enforcement requirements

### 4.3 Processing Timeline
- **Immediate**: Request submission and confirmation
- **24 hours**: Identity verification
- **30 days**: Complete data deletion (legal requirement)
- **Completion**: Final confirmation email

## Step 5: Monitoring and Compliance

### 5.1 Admin Monitoring
- Real-time dashboard with statistics
- Request processing logs
- Error tracking and resolution
- Performance metrics

### 5.2 Compliance Features
- GDPR-compliant deletion process
- 30-day processing timeline
- Audit trails for all actions
- Data retention policies
- Legal basis documentation

### 5.3 Email Notifications
- Confirmation emails to users
- Status update notifications
- Completion confirmations
- Admin alerts for issues

## Step 6: Testing

### 6.1 Test Scenarios
1. **User submits deletion request**
   - Fill out the form at `/data-deletion`
   - Verify confirmation email
   - Check request appears in admin dashboard

2. **Admin processes request**
   - Verify user identity
   - Update request status
   - Process data deletion
   - Confirm completion

3. **User cancels request**
   - Submit request
   - Cancel from dashboard
   - Verify cancellation

### 6.2 Error Handling
- Test with invalid data
- Test network failures
- Test database errors
- Verify error messages

## Step 7: Security Considerations

### 7.1 Access Control
- Only authenticated users can submit requests
- Only admins can process requests
- Users can only see their own requests
- RLS policies protect data

### 7.2 Data Protection
- Secure API endpoints
- Input validation
- SQL injection prevention
- Audit logging

## Troubleshooting

### Common Issues

1. **RLS Policy Errors**
   - Run the RLS fix scripts in Supabase
   - Check user permissions
   - Verify admin role assignment

2. **Function Errors**
   - Check database function syntax
   - Verify table structure
   - Check for missing dependencies

3. **API Errors**
   - Check authentication
   - Verify request format
   - Check server logs

### Support
For issues or questions:
- Check the Supabase logs
- Review the application console
- Contact the development team

## Maintenance

### Regular Tasks
- Monitor deletion request volume
- Review processing times
- Update retention policies
- Audit compliance procedures
- Backup important data

### Updates
- Keep the system updated
- Monitor for security patches
- Update documentation
- Train admin users

---

**Note**: This system is designed to be GDPR-compliant and follows data protection best practices. Always ensure compliance with local data protection laws and regulations. 