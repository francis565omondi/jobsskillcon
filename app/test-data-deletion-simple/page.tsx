"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function SimpleDataDeletionTestPage() {
  const [loading, setLoading] = useState(false);

  const simulateCheck = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setLoading(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Data Deletion System Test (Simple)</h1>
        
        <div className="grid gap-6">
          {/* Basic Test */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Component Test</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Badge variant="default">
                    ✅ Components Working
                  </Badge>
                </div>
                <Button onClick={simulateCheck} disabled={loading}>
                  {loading ? "Testing..." : "Test Button"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <p className="text-slate-600">
                  If this page loads without errors, the issue is likely with the DataDeletionService import.
                </p>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-900 mb-2">To test the full system:</h4>
                  <ol className="list-decimal list-inside space-y-1 text-sm text-blue-800">
                    <li>First, run the SQL script in Supabase</li>
                    <li>Then visit <code className="bg-blue-100 px-1 rounded">/test-data-deletion</code></li>
                    <li>If that fails, check the browser console for errors</li>
                  </ol>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
} 