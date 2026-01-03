"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Calendar, CheckCircle2, XCircle, Clock, Plus } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

const initialLeaveRequests = [
  {
    id: "LR001",
    employee: "John Doe",
    type: "Sick Leave",
    startDate: "2026-01-10",
    endDate: "2026-01-12",
    days: 3,
    status: "Approved",
    reason: "Flu and fever",
  },
  {
    id: "LR002",
    employee: "Sarah Wilson",
    type: "Annual Leave",
    startDate: "2026-02-15",
    endDate: "2026-02-22",
    days: 6,
    status: "Pending",
    reason: "Family vacation",
  },
  {
    id: "LR003",
    employee: "Michael Chen",
    type: "Casual Leave",
    startDate: "2026-01-05",
    endDate: "2026-01-05",
    days: 1,
    status: "Rejected",
    reason: "Personal work",
  },
  {
    id: "LR004",
    employee: "Emma Thompson",
    type: "Maternity Leave",
    startDate: "2026-03-01",
    endDate: "2026-05-30",
    days: 90,
    status: "Approved",
    reason: "Maternity leave",
  },
]

export default function LeaveManagementPage() {
  const [leaveRequests, setLeaveRequests] = useState(initialLeaveRequests)
  const [applyDialogOpen, setApplyDialogOpen] = useState(false)
  const [viewDialogOpen, setViewDialogOpen] = useState(false)
  const [selectedLeave, setSelectedLeave] = useState<any>(null)
  const [newLeave, setNewLeave] = useState({
    employee: "",
    type: "",
    startDate: "",
    endDate: "",
    reason: "",
  })
  const { toast } = useToast()

  const calculateDays = (start: string, end: string) => {
    const startDate = new Date(start)
    const endDate = new Date(end)
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime())
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1
    return diffDays
  }

  const handleApplyLeave = () => {
    if (!newLeave.employee || !newLeave.type || !newLeave.startDate || !newLeave.endDate || !newLeave.reason) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    const days = calculateDays(newLeave.startDate, newLeave.endDate)
    const newRequest = {
      id: `LR${String(leaveRequests.length + 1).padStart(3, "0")}`,
      ...newLeave,
      days,
      status: "Pending",
    }

    setLeaveRequests([newRequest, ...leaveRequests])
    setApplyDialogOpen(false)
    setNewLeave({ employee: "", type: "", startDate: "", endDate: "", reason: "" })
    toast({
      title: "Success",
      description: "Leave application submitted successfully",
    })
  }

  const handleApproveLeave = (id: string) => {
    setLeaveRequests(leaveRequests.map((req) => (req.id === id ? { ...req, status: "Approved" } : req)))
    setViewDialogOpen(false)
    toast({
      title: "Success",
      description: "Leave request approved",
    })
  }

  const handleRejectLeave = (id: string) => {
    setLeaveRequests(leaveRequests.map((req) => (req.id === id ? { ...req, status: "Rejected" } : req)))
    setViewDialogOpen(false)
    toast({
      title: "Success",
      description: "Leave request rejected",
    })
  }

  const pendingCount = leaveRequests.filter((req) => req.status === "Pending").length
  const approvedCount = leaveRequests.filter((req) => req.status === "Approved").length
  const rejectedCount = leaveRequests.filter((req) => req.status === "Rejected").length
  const onLeaveCount = leaveRequests.filter(
    (req) => req.status === "Approved" && new Date(req.startDate) <= new Date() && new Date(req.endDate) >= new Date(),
  ).length

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/40">
        <DashboardSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-6 sticky top-0 bg-background z-10">
            <SidebarTrigger />
            <div className="ml-4 flex-1">
              <h1 className="text-xl font-semibold">Leave Management</h1>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Button size="sm" onClick={() => setApplyDialogOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Apply for Leave
              </Button>
            </div>
          </header>
          <main className="p-6 space-y-6">
            <div className="grid gap-4 md:grid-cols-4">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
                  <Clock className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{pendingCount}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Approved (MTD)</CardTitle>
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{approvedCount}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Rejected (MTD)</CardTitle>
                  <XCircle className="h-4 w-4 text-destructive" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{rejectedCount}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Employees on Leave</CardTitle>
                  <Calendar className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{onLeaveCount}</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Recent Leave Applications</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Dates</TableHead>
                      <TableHead>Days</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leaveRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell className="font-medium">{request.employee}</TableCell>
                        <TableCell>{request.type}</TableCell>
                        <TableCell>
                          <span className="text-xs text-muted-foreground block">
                            {request.startDate} to {request.endDate}
                          </span>
                        </TableCell>
                        <TableCell>{request.days}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              request.status === "Approved"
                                ? "default"
                                : request.status === "Pending"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {request.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedLeave(request)
                              setViewDialogOpen(true)
                            }}
                          >
                            View
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </main>
        </SidebarInset>
      </div>

      <Dialog open={applyDialogOpen} onOpenChange={setApplyDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Apply for Leave</DialogTitle>
            <DialogDescription>Submit a new leave application</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="employee-name">Employee Name</Label>
              <Input
                id="employee-name"
                value={newLeave.employee}
                onChange={(e) => setNewLeave({ ...newLeave, employee: e.target.value })}
                placeholder="John Doe"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="leave-type">Leave Type</Label>
              <Select value={newLeave.type} onValueChange={(val) => setNewLeave({ ...newLeave, type: val })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select leave type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sick Leave">Sick Leave</SelectItem>
                  <SelectItem value="Annual Leave">Annual Leave</SelectItem>
                  <SelectItem value="Casual Leave">Casual Leave</SelectItem>
                  <SelectItem value="Maternity Leave">Maternity Leave</SelectItem>
                  <SelectItem value="Paternity Leave">Paternity Leave</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="start-date">Start Date</Label>
                <Input
                  id="start-date"
                  type="date"
                  value={newLeave.startDate}
                  onChange={(e) => setNewLeave({ ...newLeave, startDate: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="end-date">End Date</Label>
                <Input
                  id="end-date"
                  type="date"
                  value={newLeave.endDate}
                  onChange={(e) => setNewLeave({ ...newLeave, endDate: e.target.value })}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="reason">Reason</Label>
              <Input
                id="reason"
                value={newLeave.reason}
                onChange={(e) => setNewLeave({ ...newLeave, reason: e.target.value })}
                placeholder="Brief reason for leave"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setApplyDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleApplyLeave}>Submit Application</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Leave Request Details</DialogTitle>
            <DialogDescription>Review and manage leave application</DialogDescription>
          </DialogHeader>
          {selectedLeave && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground text-xs">Request ID</Label>
                  <p className="font-mono text-sm">{selectedLeave.id}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs">Status</Label>
                  <div className="mt-1">
                    <Badge
                      variant={
                        selectedLeave.status === "Approved"
                          ? "default"
                          : selectedLeave.status === "Pending"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {selectedLeave.status}
                    </Badge>
                  </div>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground text-xs">Employee</Label>
                <p className="font-medium">{selectedLeave.employee}</p>
              </div>
              <div>
                <Label className="text-muted-foreground text-xs">Leave Type</Label>
                <p>{selectedLeave.type}</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground text-xs">Start Date</Label>
                  <p>{selectedLeave.startDate}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground text-xs">End Date</Label>
                  <p>{selectedLeave.endDate}</p>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground text-xs">Total Days</Label>
                <p className="font-bold text-lg">{selectedLeave.days} days</p>
              </div>
              <div>
                <Label className="text-muted-foreground text-xs">Reason</Label>
                <p className="text-sm">{selectedLeave.reason}</p>
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            {selectedLeave?.status === "Pending" && (
              <>
                <Button variant="destructive" onClick={() => handleRejectLeave(selectedLeave.id)}>
                  Reject
                </Button>
                <Button onClick={() => handleApproveLeave(selectedLeave.id)}>Approve</Button>
              </>
            )}
            {selectedLeave?.status !== "Pending" && (
              <Button variant="outline" onClick={() => setViewDialogOpen(false)}>
                Close
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  )
}
