"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SimpleTestPage() {
  const [count, setCount] = useState(0);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Simple Test Page</h1>
        
        <Card>
          <CardHeader>
            <CardTitle>Basic Functionality Test</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <p className="text-slate-600">
                This is a simple test page to verify that routing and basic components are working.
              </p>
              
              <div className="flex items-center space-x-4">
                <span className="text-lg font-medium">Count: {count}</span>
                <Button onClick={() => setCount(count + 1)}>
                  Increment
                </Button>
                <Button variant="outline" onClick={() => setCount(0)}>
                  Reset
                </Button>
              </div>
              
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800">
                  ✅ If you can see this page and the counter works, basic functionality is working.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 