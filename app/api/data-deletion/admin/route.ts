import { NextRequest, NextResponse } from 'next/server';
import { DataDeletionService } from '@/lib/dataDeletionService';
import { supabase } from '@/lib/supabaseClient';

export async function PUT(request: NextRequest) {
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

    if (profile?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { requestId, action, status, notes, verificationMethod } = body;

    if (!requestId || !action) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    let result;

    switch (action) {
      case 'update_status':
        if (!status) {
          return NextResponse.json(
            { error: 'Status is required' },
            { status: 400 }
          );
        }
        result = await DataDeletionService.updateDeletionRequestStatus(
          requestId, 
          status, 
          user?.id!,
          notes
        );
        break;

      case 'verify':
        if (!verificationMethod) {
          return NextResponse.json(
            { error: 'Verification method is required' },
            { status: 400 }
          );
        }
        result = await DataDeletionService.verifyDeletionRequest(
          requestId,
          user?.id!,
          verificationMethod
        );
        break;

      case 'process':
        result = await DataDeletionService.processDataDeletion(requestId, user?.id!);
        break;

      default:
        return NextResponse.json(
          { error: 'Invalid action' },
          { status: 400 }
        );
    }

    if (result.success) {
      return NextResponse.json({
        success: true,
        message: `Action ${action} completed successfully`
      });
    } else {
      return NextResponse.json(
        { error: result.error || 'Action failed' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in admin data deletion API:', error);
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

    if (profile?.role !== 'admin') {
      return NextResponse.json(
        { error: 'Admin access required' },
        { status: 403 }
      );
    }

    const url = new URL(request.url);
    const type = url.searchParams.get('type');

    let data;

    switch (type) {
      case 'statistics':
        data = await DataDeletionService.getDeletionStatistics();
        break;

      case 'pending_count':
        data = await DataDeletionService.getPendingRequestsCount();
        break;

      case 'by_status':
        const status = url.searchParams.get('status');
        if (!status) {
          return NextResponse.json(
            { error: 'Status parameter is required' },
            { status: 400 }
          );
        }
        data = await DataDeletionService.getRequestsByStatus(status as any);
        break;

      case 'search':
        const query = url.searchParams.get('q');
        if (!query) {
          return NextResponse.json(
            { error: 'Search query is required' },
            { status: 400 }
          );
        }
        data = await DataDeletionService.searchDeletionRequests(query);
        break;

      default:
        return NextResponse.json(
          { error: 'Invalid type parameter' },
          { status: 400 }
        );
    }

    return NextResponse.json({ data });
  } catch (error) {
    console.error('Error in admin data deletion GET API:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
} 