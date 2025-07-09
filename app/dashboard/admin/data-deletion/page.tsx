"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Trash2, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Search, 
  Filter, 
  Eye, 
  Play, 
  Shield,
  BarChart3,
  Users,
  Calendar,
  Mail,
  Phone,
  Building,
  User,
  FileText,
  Activity
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { DataDeletionService, DataDeletionRequest, DeletionStatistics } from "@/lib/dataDeletionService";

export default function AdminDataDeletionPage() {
  const { toast } = useToast();
  const [requests, setRequests] = useState<DataDeletionRequest[]>([]);
  const [statistics, setStatistics] = useState<DeletionStatistics | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedRequest, setSelectedRequest] = useState<DataDeletionRequest | null>(null);
  const [processingRequest, setProcessingRequest] = useState<string | null>(null);
  const [adminNotes, setAdminNotes] = useState("");
  const [verificationMethod, setVerificationMethod] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [requestsData, statsData] = await Promise.all([
        DataDeletionService.getAllDeletionRequests(),
        DataDeletionService.getDeletionStatistics()
      ]);
      setRequests(requestsData);
      setStatistics(statsData);
    } catch (error) {
      console.error('Error loading data:', error);
      toast({
        title: "Error",
        description: "Failed to load deletion requests",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (requestId: string, status: DataDeletionRequest['status']) => {
    try {
      setProcessingRequest(requestId);
      const result = await DataDeletionService.updateDeletionRequestStatus(
        requestId, 
        status, 
        "admin", // This should be the actual admin user ID
        adminNotes
      );

      if (result.success) {
        toast({
          title: "Success",
          description: `Request status updated to ${status}`,
        });
        loadData();
        setAdminNotes("");
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to update status",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error updating status:', error);
      toast({
        title: "Error",
        description: "Failed to update request status",
        variant: "destructive"
      });
    } finally {
      setProcessingRequest(null);
    }
  };

  const handleVerifyRequest = async (requestId: string) => {
    try {
      setProcessingRequest(requestId);
      const result = await DataDeletionService.verifyDeletionRequest(
        requestId,
        "admin", // This should be the actual admin user ID
        verificationMethod
      );

      if (result.success) {
        toast({
          title: "Success",
          description: "Request verified successfully",
        });
        loadData();
        setVerificationMethod("");
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to verify request",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error verifying request:', error);
      toast({
        title: "Error",
        description: "Failed to verify request",
        variant: "destructive"
      });
    } finally {
      setProcessingRequest(null);
    }
  };

  const handleProcessDeletion = async (requestId: string) => {
    try {
      setProcessingRequest(requestId);
      const result = await DataDeletionService.processDataDeletion(
        requestId,
        "admin" // This should be the actual admin user ID
      );

      if (result.success) {
        toast({
          title: "Success",
          description: "Data deletion processed successfully",
        });
        loadData();
      } else {
        toast({
          title: "Error",
          description: result.error || "Failed to process deletion",
          variant: "destructive"
        });
      }
    } catch (error) {
      console.error('Error processing deletion:', error);
      toast({
        title: "Error",
        description: "Failed to process data deletion",
        variant: "destructive"
      });
    } finally {
      setProcessingRequest(null);
    }
  };

  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.reason.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || request.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'verified': return <Shield className="w-4 h-4" />;
      case 'processing': return <Activity className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'cancelled': return <AlertTriangle className="w-4 h-4" />;
      case 'rejected': return <AlertTriangle className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'verified': return 'bg-blue-100 text-blue-800';
      case 'processing': return 'bg-orange-100 text-orange-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getAccountTypeIcon = (type: string) => {
    switch (type) {
      case 'job-seeker': return <User className="w-4 h-4" />;
      case 'employer': return <Building className="w-4 h-4" />;
      case 'both': return <Users className="w-4 h-4" />;
      case 'visitor': return <Eye className="w-4 h-4" />;
      default: return <User className="w-4 h-4" />;
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading deletion requests...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Data Deletion Management</h1>
        <p className="text-gray-600">Manage and process data deletion requests from users</p>
      </div>

      {/* Statistics Cards */}
      {statistics && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{statistics.total_requests}</div>
              <p className="text-xs text-muted-foreground">
                {statistics.requests_this_month} this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{statistics.pending_requests}</div>
              <p className="text-xs text-muted-foreground">
                Awaiting processing
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Processing</CardTitle>
              <Activity className="h-4 w-4 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-orange-600">{statistics.processing_requests}</div>
              <p className="text-xs text-muted-foreground">
                Currently being processed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{statistics.completed_requests}</div>
              <p className="text-xs text-muted-foreground">
                Avg {statistics.avg_processing_time_hours.toFixed(1)}h processing time
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      <Tabs defaultValue="requests" className="space-y-6">
        <TabsList>
          <TabsTrigger value="requests">Deletion Requests</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="space-y-6">
          {/* Filters */}
          <Card>
            <CardHeader>
              <CardTitle>Filters & Search</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by name, email, or reason..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Statuses</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="verified">Verified</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Requests Table */}
          <Card>
            <CardHeader>
              <CardTitle>Deletion Requests ({filteredRequests.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Account Type</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{request.full_name}</div>
                            <div className="text-sm text-gray-500">{request.email}</div>
                            {request.phone && (
                              <div className="text-sm text-gray-500 flex items-center">
                                <Phone className="w-3 h-3 mr-1" />
                                {request.phone}
                              </div>
                            )}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {getAccountTypeIcon(request.account_type)}
                            <span className="capitalize">{request.account_type.replace('-', ' ')}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(request.status)}>
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(request.status)}
                              <span className="capitalize">{request.status}</span>
                            </div>
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">
                            <div>{new Date(request.created_at).toLocaleDateString()}</div>
                            <div className="text-gray-500">
                              {new Date(request.created_at).toLocaleTimeString()}
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex space-x-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  onClick={() => setSelectedRequest(request)}
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>Deletion Request Details</DialogTitle>
                                </DialogHeader>
                                {selectedRequest && (
                                  <div className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                      <div>
                                        <label className="text-sm font-medium">Full Name</label>
                                        <p className="text-sm text-gray-600">{selectedRequest.full_name}</p>
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">Email</label>
                                        <p className="text-sm text-gray-600">{selectedRequest.email}</p>
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">Phone</label>
                                        <p className="text-sm text-gray-600">{selectedRequest.phone || 'Not provided'}</p>
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">Account Type</label>
                                        <p className="text-sm text-gray-600 capitalize">{selectedRequest.account_type.replace('-', ' ')}</p>
                                      </div>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Reason for Deletion</label>
                                      <p className="text-sm text-gray-600 mt-1">{selectedRequest.reason}</p>
                                    </div>
                                    <div>
                                      <label className="text-sm font-medium">Backup Data Requested</label>
                                      <p className="text-sm text-gray-600">{selectedRequest.backup_data_requested ? 'Yes' : 'No'}</p>
                                    </div>
                                    {selectedRequest.admin_notes && (
                                      <div>
                                        <label className="text-sm font-medium">Admin Notes</label>
                                        <p className="text-sm text-gray-600 mt-1">{selectedRequest.admin_notes}</p>
                                      </div>
                                    )}
                                    <div className="grid grid-cols-2 gap-4">
                                      <div>
                                        <label className="text-sm font-medium">Created</label>
                                        <p className="text-sm text-gray-600">
                                          {new Date(selectedRequest.created_at).toLocaleString()}
                                        </p>
                                      </div>
                                      <div>
                                        <label className="text-sm font-medium">Estimated Completion</label>
                                        <p className="text-sm text-gray-600">
                                          {selectedRequest.estimated_completion_date 
                                            ? new Date(selectedRequest.estimated_completion_date).toLocaleDateString()
                                            : 'Not set'
                                          }
                                        </p>
                                      </div>
                                    </div>
                                  </div>
                                )}
                              </DialogContent>
                            </Dialog>

                            {request.status === 'pending' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleStatusUpdate(request.id, 'verified')}
                                disabled={processingRequest === request.id}
                              >
                                <Shield className="w-4 h-4" />
                              </Button>
                            )}

                            {request.status === 'verified' && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleProcessDeletion(request.id)}
                                disabled={processingRequest === request.id}
                              >
                                <Play className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Status Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                {statistics && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Pending</span>
                      <span className="text-sm font-medium">{statistics.pending_requests}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Processing</span>
                      <span className="text-sm font-medium">{statistics.processing_requests}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Completed</span>
                      <span className="text-sm font-medium">{statistics.completed_requests}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Cancelled</span>
                      <span className="text-sm font-medium">{statistics.cancelled_requests}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Rejected</span>
                      <span className="text-sm font-medium">{statistics.rejected_requests}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                {statistics && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Average Processing Time</span>
                      <span className="text-sm font-medium">
                        {statistics.avg_processing_time_hours.toFixed(1)} hours
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Requests This Month</span>
                      <span className="text-sm font-medium">{statistics.requests_this_month}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Total Requests</span>
                      <span className="text-sm font-medium">{statistics.total_requests}</span>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
} 