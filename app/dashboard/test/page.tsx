"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardTestPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Dashboard Test Page</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Dashboard Layout Test</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 mb-4">
              This page tests if the dashboard layout is working properly.
            </p>
            
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800">
                  ✅ If you can see this page, the dashboard layout is working.
                </p>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800">
                  ✅ The footer should appear at the bottom of this content.
                </p>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-yellow-800">
                  ✅ Try scrolling down to see the footer.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Add some content to make the page scrollable */}
        <div className="mt-8 space-y-4">
          {Array.from({ length: 10 }, (_, i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <p className="text-slate-600">Additional content block {i + 1}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
} 