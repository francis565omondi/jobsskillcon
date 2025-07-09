"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DataDeletionService } from "@/lib/dataDeletionService";
import { useToast } from "@/hooks/use-toast";

export default function TestDataDeletionPage() {
  const { toast } = useToast();
  const [tableStatus, setTableStatus] = useState<{ exists: boolean; error?: string } | null>(null);
  const [testRequest, setTestRequest] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkTables();
  }, []);

  const checkTables = async () => {
    setLoading(true);
    try {
      const status = await DataDeletionService.checkTablesExist();
      setTableStatus(status);
      
      if (status.exists) {
        toast({
          title: "✅ Tables Exist",
          description: "Data deletion tables are properly set up",
        });
      } else {
        toast({
          title: "❌ Tables Missing",
          description: status.error || "Data deletion tables are not set up",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error checking tables:', error);
      toast({
        title: "❌ Error",
        description: "Failed to check table status",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const createTestRequest = async () => {
    setLoading(true);
    try {
      const result = await DataDeletionService.createDeletionRequest({
        full_name: "Test User",
        email: "test@example.com",
        phone: "+1234567890",
        account_type: "job-seeker",
        reason: "Testing the data deletion system",
        backup_data_requested: false
      });

      if (result.success) {
        setTestRequest({ id: result.requestId, ...result });
        toast({
          title: "✅ Test Request Created",
          description: `Request ID: ${result.requestId}`,
        });
      } else {
        toast({
          title: "❌ Failed to Create Request",
          description: result.error || "Unknown error",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error creating test request:', error);
      toast({
        title: "❌ Error",
        description: "Failed to create test request",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const testGetRequests = async () => {
    setLoading(true);
    try {
      const requests = await DataDeletionService.getAllDeletionRequests();
      toast({
        title: "✅ Requests Retrieved",
        description: `Found ${requests.length} deletion requests`,
      });
    } catch (error) {
      console.error('Error getting requests:', error);
      toast({
        title: "❌ Error",
        description: "Failed to retrieve requests",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Data Deletion System Test</h1>
        
        <div className="grid gap-6">
          {/* Table Status */}
          <Card>
            <CardHeader>
              <CardTitle>Database Tables Status</CardTitle>
            </CardHeader>
            <CardContent>
              {tableStatus ? (
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Badge variant={tableStatus.exists ? "default" : "destructive"}>
                      {tableStatus.exists ? "✅ Tables Exist" : "❌ Tables Missing"}
                    </Badge>
                  </div>
                  {tableStatus.error && (
                    <div className="text-sm text-red-600 bg-red-50 p-3 rounded">
                      <strong>Error:</strong> {tableStatus.error}
                    </div>
                  )}
                  <Button onClick={checkTables} disabled={loading}>
                    {loading ? "Checking..." : "Refresh Status"}
                  </Button>
                </div>
              ) : (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                  <p>Checking table status...</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Test Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Test Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex space-x-4">
                  <Button 
                    onClick={createTestRequest} 
                    disabled={loading || !tableStatus?.exists}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {loading ? "Creating..." : "Create Test Request"}
                  </Button>
                  <Button 
                    onClick={testGetRequests} 
                    disabled={loading || !tableStatus?.exists}
                    variant="outline"
                  >
                    {loading ? "Testing..." : "Test Get Requests"}
                  </Button>
                </div>
                
                {testRequest && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-semibold text-green-900 mb-2">Test Request Created Successfully</h4>
                    <p className="text-sm text-green-800">
                      <strong>Request ID:</strong> {testRequest.id}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Setup Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">If Tables Don't Exist:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-slate-600">
                    <li>Go to your Supabase dashboard</li>
                    <li>Navigate to the SQL Editor</li>
                    <li>Copy and paste the contents of <code className="bg-slate-100 px-1 rounded">sql/setup_data_deletion_system_fixed.sql</code></li>
                    <li>Execute the script</li>
                    <li>Refresh this page to test again</li>
                  </ol>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2">Expected Results:</h4>
                  <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
                    <li>✅ Tables Exist badge should be green</li>
                    <li>✅ Create Test Request should work</li>
                    <li>✅ Test Get Requests should show count</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
} 