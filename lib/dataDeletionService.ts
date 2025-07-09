import { supabase } from './supabaseClient'

export interface DataDeletionRequest {
  id: string
  user_id?: string
  full_name: string
  email: string
  phone?: string
  account_type: 'job-seeker' | 'employer' | 'both' | 'visitor'
  reason: string
  backup_data_requested: boolean
  status: 'pending' | 'verified' | 'processing' | 'completed' | 'cancelled' | 'rejected'
  priority: 'low' | 'normal' | 'high' | 'urgent'
  estimated_completion_date?: string
  actual_completion_date?: string
  admin_notes?: string
  verification_method?: string
  verification_date?: string
  created_at: string
  updated_at: string
  processed_by?: string
  processed_at?: string
}

export interface DeletionLog {
  id: string
  deletion_request_id: string
  action: string
  status: string
  details?: string
  data_types_processed?: string[]
  records_deleted?: number
  processing_time_ms?: number
  error_message?: string
  created_at: string
  processed_by?: string
}

export interface DeletionStatistics {
  total_requests: number
  pending_requests: number
  processing_requests: number
  completed_requests: number
  cancelled_requests: number
  rejected_requests: number
  avg_processing_time_hours: number
  requests_this_month: number
}

export class DataDeletionService {
  // Check if data deletion tables exist
  static async checkTablesExist(): Promise<{ exists: boolean; error?: string }> {
    try {
      const { data, error } = await supabase
        .from('data_deletion_requests')
        .select('id')
        .limit(1)

      if (error) {
        console.error('Tables check error:', error)
        return { exists: false, error: error.message }
      }
      
      return { exists: true }
    } catch (error) {
      console.error('Tables check exception:', error)
      return { exists: false, error: error instanceof Error ? error.message : 'Unknown error' }
    }
  }

  // Create a new deletion request
  static async createDeletionRequest(request: Omit<DataDeletionRequest, 'id' | 'status' | 'priority' | 'created_at' | 'updated_at'>): Promise<{ success: boolean; requestId?: string; error?: string }> {
    try {
      // Check if tables exist first
      const tableCheck = await this.checkTablesExist()
      if (!tableCheck.exists) {
        return { success: false, error: 'Data deletion system not set up. Please contact support.' }
      }

      const { data, error } = await supabase
        .from('data_deletion_requests')
        .insert([{
          ...request,
          estimated_completion_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days from now
        }])
        .select('id')
        .single()

      if (error) throw error

      // Send confirmation email
      await this.sendDeletionConfirmationEmail(request.email, data.id)

      return { success: true, requestId: data.id }
    } catch (error) {
      console.error('Error creating deletion request:', error)
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
    }
  }

  // Get user's deletion requests
  static async getUserDeletionRequests(userId: string): Promise<DataDeletionRequest[]> {
    try {
      console.log('Fetching deletion requests for user:', userId)
      
      // Check if tables exist first
      const tableCheck = await this.checkTablesExist()
      if (!tableCheck.exists) {
        console.log('Tables do not exist, returning empty array')
        return []
      }

      const { data, error } = await supabase
        .from('data_deletion_requests')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Supabase error:', error)
        throw error
      }
      
      console.log('Successfully fetched deletion requests:', data?.length || 0)
      return data || []
    } catch (error) {
      console.error('Error fetching user deletion requests:', error)
      // Return empty array instead of throwing to prevent app crashes
      return []
    }
  }

  // Get all deletion requests (admin only)
  static async getAllDeletionRequests(): Promise<DataDeletionRequest[]> {
    try {
      // Check if tables exist first
      const tableCheck = await this.checkTablesExist()
      if (!tableCheck.exists) {
        return []
      }

      const { data, error } = await supabase
        .from('data_deletion_requests')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching all deletion requests:', error)
      return []
    }
  }

  // Get deletion request by ID
  static async getDeletionRequest(id: string): Promise<DataDeletionRequest | null> {
    try {
      // Check if tables exist first
      const tableCheck = await this.checkTablesExist()
      if (!tableCheck.exists) {
        return null
      }

      const { data, error } = await supabase
        .from('data_deletion_requests')
        .select('*')
        .eq('id', id)
        .single()

      if (error) throw error
      return data
    } catch (error) {
      console.error('Error fetching deletion request:', error)
      return null
    }
  }

  // Get deletion logs for a request
  static async getDeletionLogs(requestId: string): Promise<DeletionLog[]> {
    try {
      // Check if tables exist first
      const tableCheck = await this.checkTablesExist()
      if (!tableCheck.exists) {
        return []
      }

      const { data, error } = await supabase
        .from('data_deletion_logs')
        .select('*')
        .eq('deletion_request_id', requestId)
        .order('created_at', { ascending: true })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching deletion logs:', error)
      return []
    }
  }

  // Update deletion request status (admin only)
  static async updateDeletionRequestStatus(
    requestId: string, 
    status: DataDeletionRequest['status'], 
    adminUserId: string,
    notes?: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const updateData: any = {
        status,
        updated_at: new Date().toISOString()
      }

      if (notes) updateData.admin_notes = notes
      if (status === 'processing') updateData.processed_by = adminUserId
      if (status === 'completed') updateData.actual_completion_date = new Date().toISOString()

      const { error } = await supabase
        .from('data_deletion_requests')
        .update(updateData)
        .eq('id', requestId)

      if (error) throw error

      // Log the status change
      await this.logDeletionAction(requestId, 'STATUS_UPDATE', 'SUCCESS', `Status changed to ${status}`, adminUserId)

      return { success: true }
    } catch (error) {
      console.error('Error updating deletion request status:', error)
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
    }
  }

  // Process data deletion (admin only)
  static async processDataDeletion(requestId: string, adminUserId: string): Promise<{ success: boolean; error?: string }> {
    try {
      // Call the database function to process deletion
      const { data, error } = await supabase.rpc('process_data_deletion', {
        deletion_request_id: requestId,
        admin_user_id: adminUserId
      })

      if (error) throw error

      // Send completion email
      const request = await this.getDeletionRequest(requestId)
      if (request) {
        await this.sendDeletionCompletionEmail(request.email, requestId)
      }

      return { success: true }
    } catch (error) {
      console.error('Error processing data deletion:', error)
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
    }
  }

  // Get deletion statistics (admin only)
  static async getDeletionStatistics(): Promise<DeletionStatistics | null> {
    try {
      const { data, error } = await supabase.rpc('get_deletion_statistics')

      if (error) throw error
      return data?.[0] || null
    } catch (error) {
      console.error('Error fetching deletion statistics:', error)
      return null
    }
  }

  // Verify deletion request (admin only)
  static async verifyDeletionRequest(
    requestId: string, 
    adminUserId: string, 
    verificationMethod: string
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase
        .from('data_deletion_requests')
        .update({
          status: 'verified',
          verification_method: verificationMethod,
          verification_date: new Date().toISOString(),
          processed_by: adminUserId,
          updated_at: new Date().toISOString()
        })
        .eq('id', requestId)

      if (error) throw error

      // Log the verification
      await this.logDeletionAction(requestId, 'VERIFICATION', 'SUCCESS', `Verified via ${verificationMethod}`, adminUserId)

      return { success: true }
    } catch (error) {
      console.error('Error verifying deletion request:', error)
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
    }
  }

  // Cancel deletion request
  static async cancelDeletionRequest(requestId: string, userId: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase
        .from('data_deletion_requests')
        .update({
          status: 'cancelled',
          updated_at: new Date().toISOString()
        })
        .eq('id', requestId)
        .eq('user_id', userId) // Ensure user can only cancel their own requests

      if (error) throw error

      // Log the cancellation
      await this.logDeletionAction(requestId, 'CANCELLATION', 'SUCCESS', 'Request cancelled by user', userId)

      return { success: true }
    } catch (error) {
      console.error('Error cancelling deletion request:', error)
      return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
    }
  }

  // Log deletion action
  private static async logDeletionAction(
    requestId: string, 
    action: string, 
    status: string, 
    details: string, 
    processedBy: string
  ): Promise<void> {
    try {
      await supabase
        .from('data_deletion_logs')
        .insert([{
          deletion_request_id: requestId,
          action,
          status,
          details,
          processed_by: processedBy
        }])
    } catch (error) {
      console.error('Error logging deletion action:', error)
    }
  }

  // Send confirmation email
  private static async sendDeletionConfirmationEmail(email: string, requestId: string): Promise<void> {
    try {
      // This would integrate with your email service
      console.log(`Sending deletion confirmation email to ${email} for request ${requestId}`)
      
      // Example email content
      const emailContent = {
        to: email,
        subject: 'Data Deletion Request Confirmation - SkillConnect',
        html: `
          <h2>Data Deletion Request Confirmed</h2>
          <p>We have received your request to delete your personal data from SkillConnect.</p>
          <p><strong>Request ID:</strong> ${requestId}</p>
          <p>We will process your request within 30 days as required by law.</p>
          <p>You will receive updates on the status of your request.</p>
          <p>If you have any questions, please contact our support team.</p>
        `
      }
      
      // Send email using your email service
      // await emailService.sendEmail(emailContent)
    } catch (error) {
      console.error('Error sending confirmation email:', error)
    }
  }

  // Send completion email
  private static async sendDeletionCompletionEmail(email: string, requestId: string): Promise<void> {
    try {
      console.log(`Sending deletion completion email to ${email} for request ${requestId}`)
      
      const emailContent = {
        to: email,
        subject: 'Data Deletion Completed - SkillConnect',
        html: `
          <h2>Data Deletion Completed</h2>
          <p>Your personal data has been successfully deleted from SkillConnect.</p>
          <p><strong>Request ID:</strong> ${requestId}</p>
          <p>All your personal information has been permanently removed from our systems.</p>
          <p>Thank you for using SkillConnect.</p>
        `
      }
      
      // Send email using your email service
      // await emailService.sendEmail(emailContent)
    } catch (error) {
      console.error('Error sending completion email:', error)
    }
  }

  // Get pending requests count (for admin dashboard)
  static async getPendingRequestsCount(): Promise<number> {
    try {
      const { count, error } = await supabase
        .from('data_deletion_requests')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'pending')

      if (error) throw error
      return count || 0
    } catch (error) {
      console.error('Error fetching pending requests count:', error)
      return 0
    }
  }

  // Get requests by status
  static async getRequestsByStatus(status: DataDeletionRequest['status']): Promise<DataDeletionRequest[]> {
    try {
      const { data, error } = await supabase
        .from('data_deletion_requests')
        .select('*')
        .eq('status', status)
        .order('created_at', { ascending: false })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error fetching requests by status:', error)
      return []
    }
  }

  // Search deletion requests (admin only)
  static async searchDeletionRequests(query: string): Promise<DataDeletionRequest[]> {
    try {
      const { data, error } = await supabase
        .from('data_deletion_requests')
        .select('*')
        .or(`full_name.ilike.%${query}%,email.ilike.%${query}%,reason.ilike.%${query}%`)
        .order('created_at', { ascending: false })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error searching deletion requests:', error)
      return []
    }
  }
} 