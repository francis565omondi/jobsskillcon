import { NextRequest, NextResponse } from 'next/server';
import { DataDeletionService } from '@/lib/dataDeletionService';
import { supabase } from '@/lib/supabaseClient';

export async function POST(request: NextRequest) {
  try {
    // Get current user from request headers
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    // Validate required fields
    const { full_name, email, phone, account_type, reason, backup_data_requested } = body;
    
    if (!full_name || !email || !account_type || !reason) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate account type
    const validAccountTypes = ['job-seeker', 'employer', 'both', 'visitor'];
    if (!validAccountTypes.includes(account_type)) {
      return NextResponse.json(
        { error: 'Invalid account type' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Create deletion request
    const result = await DataDeletionService.createDeletionRequest({
      user_id: user?.id,
      full_name,
      email,
      phone: phone || undefined,
      account_type,
      reason,
      backup_data_requested: backup_data_requested || false
    });

    if (result.success) {
      return NextResponse.json({
        success: true,
        requestId: result.requestId,
        message: 'Deletion request created successfully'
      });
    } else {
      return NextResponse.json(
        { error: result.error || 'Failed to create deletion request' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in data deletion API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    // Get current user from request headers
    const authHeader = request.headers.get('authorization');
    if (!authHeader) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    const token = authHeader.replace('Bearer ', '');
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);
    
    if (authError) {
      return NextResponse.json(
        { error: 'Authentication required' },
        { status: 401 }
      );
    }

    // Check if user is admin
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user?.id)
      .single();

    const isAdmin = profile?.role === 'admin';
    const url = new URL(request.url);
    const requestId = url.searchParams.get('id');

    if (requestId) {
      // Get specific deletion request
      const deletionRequest = await DataDeletionService.getDeletionRequest(requestId);
      
      if (!deletionRequest) {
        return NextResponse.json(
          { error: 'Deletion request not found' },
          { status: 404 }
        );
      }

      // Check if user can access this request
      if (!isAdmin && deletionRequest.user_id !== user?.id) {
        return NextResponse.json(
          { error: 'Access denied' },
          { status: 403 }
        );
      }

      return NextResponse.json({ deletionRequest });
    } else {
      // Get deletion requests
      let deletionRequests;
      
      if (isAdmin) {
        deletionRequests = await DataDeletionService.getAllDeletionRequests();
      } else {
        deletionRequests = await DataDeletionService.getUserDeletionRequests(user?.id!);
      }

      return NextResponse.json({ deletionRequests });
    }
  } catch (error) {
    console.error('Error in data deletion GET API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 