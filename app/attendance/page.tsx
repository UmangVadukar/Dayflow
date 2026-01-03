import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Clock, AlertTriangle, CheckCircle2 } from "lucide-react"

const attendanceRecords = [
  { employee: "John Doe", date: "2026-01-03", checkIn: "08:45 AM", checkOut: "05:30 PM", status: "On Time" },
  { employee: "Sarah Wilson", date: "2026-01-03", checkIn: "09:15 AM", checkOut: "06:00 PM", status: "Late" },
  { employee: "Emma Thompson", date: "2026-01-03", checkIn: "08:55 AM", checkOut: "05:15 PM", status: "On Time" },
  { employee: "Robert Fox", date: "2026-01-03", checkIn: "08:30 AM", checkOut: "05:00 PM", status: "On Time" },
  { employee: "Alice Brown", date: "2026-01-03", checkIn: "-", checkOut: "-", status: "Absent" },
]

export default function AttendancePage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/40">
        <DashboardSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b px-6 sticky top-0 bg-background z-10">
            <SidebarTrigger />
            <div className="ml-4">
              <h1 className="text-xl font-semibold">Attendance Logs</h1>
            </div>
          </header>
          <main className="p-6 space-y-6">
            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Today's Presence</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">92%</span>
                    <CheckCircle2 className="h-5 w-5 text-green-500" />
                  </div>
                  <Progress value={92} className="h-2 mt-4" />
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Late Arrivals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">4</span>
                    <AlertTriangle className="h-5 w-5 text-yellow-500" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">2% increase from yesterday</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Average Work Hours</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">8.4h</span>
                    <Clock className="h-5 w-5 text-blue-500" />
                  </div>
                  <p className="text-xs text-muted-foreground mt-4">Calculated from last 30 days</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Daily Attendance - Jan 03, 2026</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Check-In</TableHead>
                      <TableHead>Check-Out</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {attendanceRecords.map((record, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium">{record.employee}</TableCell>
                        <TableCell>{record.checkIn}</TableCell>
                        <TableCell>{record.checkOut}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              record.status === "On Time"
                                ? "default"
                                : record.status === "Late"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {record.status}
                          </Badge>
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
    </SidebarProvider>
  )
}
