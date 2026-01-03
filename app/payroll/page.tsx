"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Download, CreditCard, DollarSign, TrendingUp } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

const payrolls = [
  {
    employee: "John Doe",
    period: "Jan 2026",
    basic: "$5,000",
    bonus: "$500",
    deductions: "$200",
    total: "$5,300",
    status: "Paid",
  },
  {
    employee: "Sarah Wilson",
    period: "Jan 2026",
    basic: "$4,500",
    bonus: "$200",
    deductions: "$150",
    total: "$4,550",
    status: "Paid",
  },
  {
    employee: "Emma Thompson",
    period: "Jan 2026",
    basic: "$6,200",
    bonus: "$1,000",
    deductions: "$300",
    total: "$6,900",
    status: "Processing",
  },
  {
    employee: "Michael Chen",
    period: "Jan 2026",
    basic: "$5,800",
    bonus: "$0",
    deductions: "$250",
    total: "$5,550",
    status: "Pending",
  },
]

export default function PayrollPage() {
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false)
  const [selectedPayroll, setSelectedPayroll] = useState<any>(null)
  const { toast } = useToast()

  const handleExportReports = () => {
    const csvContent = [
      ["Employee", "Period", "Basic Salary", "Bonus", "Deductions", "Total Pay", "Status"],
      ...payrolls.map((p) => [p.employee, p.period, p.basic, p.bonus, p.deductions, p.total, p.status]),
    ]
      .map((row) => row.join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `payroll-report-${new Date().toISOString().split("T")[0]}.csv`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    toast({
      title: "Success",
      description: "Payroll report exported successfully",
    })
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/40">
        <DashboardSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-6 sticky top-0 bg-background z-10">
            <SidebarTrigger />
            <div className="ml-4 flex-1">
              <h1 className="text-xl font-semibold">Payroll Management</h1>
            </div>
            <div className="ml-auto">
              <Button size="sm" onClick={handleExportReports}>
                <Download className="w-4 h-4 mr-2" />
                Export Reports
              </Button>
            </div>
          </header>
          <main className="p-6 space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Monthly Payout</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$124,500</div>
                  <div className="flex items-center text-xs text-green-500 mt-1 font-medium">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    +4.5% vs last month
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
                  <CreditCard className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">8</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">Tax Deductions</CardTitle>
                  <div className="h-4 w-4 rounded bg-primary/10" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">$12,480</div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Payroll History - January 2026</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Basic Salary</TableHead>
                      <TableHead>Bonus</TableHead>
                      <TableHead>Total Pay</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {payrolls.map((payroll, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{payroll.employee}</TableCell>
                        <TableCell>{payroll.basic}</TableCell>
                        <TableCell>{payroll.bonus}</TableCell>
                        <TableCell className="font-bold">{payroll.total}</TableCell>
                        <TableCell>
                          <Badge variant={payroll.status === "Paid" ? "default" : "outline"}>{payroll.status}</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setSelectedPayroll(payroll)
                              setDetailsDialogOpen(true)
                            }}
                          >
                            Details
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

      <Dialog open={detailsDialogOpen} onOpenChange={setDetailsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Payroll Details</DialogTitle>
            <DialogDescription>Complete salary breakdown for the selected employee</DialogDescription>
          </DialogHeader>
          {selectedPayroll && (
            <div className="grid gap-4 py-4">
              <div>
                <Label className="text-muted-foreground text-xs">Employee Name</Label>
                <p className="font-bold text-lg">{selectedPayroll.employee}</p>
              </div>
              <div>
                <Label className="text-muted-foreground text-xs">Pay Period</Label>
                <p>{selectedPayroll.period}</p>
              </div>
              <div className="border-t pt-4 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Basic Salary</span>
                  <span className="font-medium">{selectedPayroll.basic}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Performance Bonus</span>
                  <span className="font-medium text-green-600">{selectedPayroll.bonus}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Tax Deductions</span>
                  <span className="font-medium text-red-600">-{selectedPayroll.deductions}</span>
                </div>
                <div className="border-t pt-3 flex justify-between items-center">
                  <span className="font-bold">Net Salary</span>
                  <span className="font-bold text-xl text-primary">{selectedPayroll.total}</span>
                </div>
              </div>
              <div>
                <Label className="text-muted-foreground text-xs">Payment Status</Label>
                <div className="mt-1">
                  <Badge variant={selectedPayroll.status === "Paid" ? "default" : "outline"}>
                    {selectedPayroll.status}
                  </Badge>
                </div>
              </div>
              <div className="border-t pt-4">
                <p className="text-xs text-muted-foreground">
                  Payment processed on{" "}
                  {selectedPayroll.status === "Paid"
                    ? "January 31, 2026"
                    : selectedPayroll.status === "Processing"
                      ? "In Progress"
                      : "Awaiting Approval"}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  )
}
