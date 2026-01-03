import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, UserPlus, Clock, CalendarCheck, TrendingUp } from "lucide-react"

const stats = [
  { title: "Total Employees", value: "248", icon: Users, change: "+12%" },
  { title: "New Joiners", value: "12", icon: UserPlus, change: "+4%" },
  { title: "On Leave", value: "18", icon: CalendarCheck, change: "-2%" },
  { title: "Avg. Attendance", value: "94%", icon: Clock, change: "+1.2%" },
]

export default function DashboardPage() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <DashboardSidebar />
        <SidebarInset>
          <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border px-6 sticky top-0 bg-card z-10">
            <SidebarTrigger />
            <div className="ml-auto flex items-center gap-4">
              <span className="text-sm font-medium text-foreground">Welcome back, HR Manager</span>
              <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-semibold text-sm">
                HR
              </div>
            </div>
          </header>
          <main className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold tracking-tight text-foreground">Overview</h1>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <Card key={stat.title} className="border-border bg-card hover:shadow-lg transition-shadow">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
                    <div className="p-2 rounded-lg bg-primary/10">
                      <stat.icon className="h-5 w-5 text-primary" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                    <p className="text-xs text-muted-foreground flex items-center mt-2">
                      <TrendingUp className="h-3 w-3 mr-1 text-accent" />
                      <span className="text-accent font-semibold mr-1">{stat.change}</span>
                      from last month
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <Card className="col-span-4 border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-foreground">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      "John Doe requested 3 days of sick leave",
                      "Sarah Wilson updated her profile information",
                      "New payroll cycle generated for January 2026",
                      "5 new employees completed onboarding",
                    ].map((activity, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-4 border-b border-border pb-4 last:border-0 last:pb-0"
                      >
                        <div className="w-2 h-2 rounded-full bg-accent" />
                        <p className="text-sm text-foreground">{activity}</p>
                        <span className="ml-auto text-xs text-muted-foreground font-medium">2h ago</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              <Card className="col-span-3 border-border bg-card">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-foreground">Upcoming Birthdays</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      { name: "Michael Chen", date: "Jan 15", dept: "Engineering" },
                      { name: "Emma Thompson", date: "Jan 18", dept: "Marketing" },
                      { name: "Robert Fox", date: "Jan 22", dept: "Sales" },
                    ].map((person, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-secondary flex items-center justify-center font-semibold text-sm text-secondary-foreground">
                          {person.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-foreground">{person.name}</p>
                          <p className="text-xs text-muted-foreground">{person.dept}</p>
                        </div>
                        <span className="ml-auto text-xs font-semibold text-accent px-2 py-1 rounded-md bg-accent/10">
                          {person.date}
                        </span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
