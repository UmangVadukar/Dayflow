"use client"

import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, UserPlus, MoreHorizontal, Filter } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Suspense, useState } from "react"
import { useToast } from "@/hooks/use-toast"

const initialEmployees = [
  {
    id: "EMP001",
    name: "John Doe",
    email: "john@dayflow.com",
    dept: "Engineering",
    role: "Frontend Developer",
    status: "Active",
  },
  {
    id: "EMP002",
    name: "Sarah Wilson",
    email: "sarah@dayflow.com",
    dept: "Marketing",
    role: "Content Strategist",
    status: "Active",
  },
  {
    id: "EMP003",
    name: "Michael Chen",
    email: "michael@dayflow.com",
    dept: "Engineering",
    role: "Backend Developer",
    status: "On Leave",
  },
  {
    id: "EMP004",
    name: "Emma Thompson",
    email: "emma@dayflow.com",
    dept: "Product",
    role: "Product Manager",
    status: "Active",
  },
  {
    id: "EMP005",
    name: "Robert Fox",
    email: "robert@dayflow.com",
    dept: "Sales",
    role: "Account Executive",
    status: "Active",
  },
  { id: "EMP006", name: "Alice Brown", email: "alice@dayflow.com", dept: "HR", role: "Recruiter", status: "Inactive" },
]

export default function EmployeesPage() {
  // <CHANGE> Added state management for search, filter, dialogs, and employee data
  const [employees, setEmployees] = useState(initialEmployees)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterDept, setFilterDept] = useState("all")
  const [addDialogOpen, setAddDialogOpen] = useState(false)
  const [editDialogOpen, setEditDialogOpen] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null)
  const [newEmployee, setNewEmployee] = useState({
    name: "",
    email: "",
    dept: "",
    role: "",
    status: "Active",
  })
  const { toast } = useToast()

  // <CHANGE> Filter employees based on search and department
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      emp.id.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesDept = filterDept === "all" || emp.dept === filterDept
    return matchesSearch && matchesDept
  })

  // <CHANGE> Handler to add new employee
  const handleAddEmployee = () => {
    if (!newEmployee.name || !newEmployee.email || !newEmployee.dept || !newEmployee.role) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }
    const newEmp = {
      id: `EMP${String(employees.length + 1).padStart(3, "0")}`,
      ...newEmployee,
    }
    setEmployees([...employees, newEmp])
    setAddDialogOpen(false)
    setNewEmployee({ name: "", email: "", dept: "", role: "", status: "Active" })
    toast({
      title: "Success",
      description: "Employee added successfully",
    })
  }

  // <CHANGE> Handler to edit employee
  const handleEditEmployee = () => {
    if (!selectedEmployee) return
    setEmployees(employees.map((emp) => (emp.id === selectedEmployee.id ? selectedEmployee : emp)))
    setEditDialogOpen(false)
    setSelectedEmployee(null)
    toast({
      title: "Success",
      description: "Employee updated successfully",
    })
  }

  // <CHANGE> Handler to terminate employee
  const handleTerminateEmployee = (empId: string) => {
    setEmployees(employees.map((emp) => (emp.id === empId ? { ...emp, status: "Inactive" } : emp)))
    toast({
      title: "Success",
      description: "Employee status updated to Inactive",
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
              <h1 className="text-xl font-semibold">Employee Directory</h1>
            </div>
            <div className="ml-auto flex items-center gap-2">
              {/* <CHANGE> Made Add Employee button functional */}
              <Button size="sm" onClick={() => setAddDialogOpen(true)}>
                <UserPlus className="w-4 h-4 mr-2" />
                Add Employee
              </Button>
            </div>
          </header>
          <Suspense fallback={<div className="p-6">Loading directory...</div>}>
            <main className="p-6 space-y-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <CardTitle className="text-lg font-bold">Manage Employees</CardTitle>
                  <div className="flex items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                      {/* <CHANGE> Made search input functional */}
                      <Input
                        placeholder="Search employees..."
                        className="pl-8 w-[250px] lg:w-[350px]"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                    {/* <CHANGE> Made filter button functional */}
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="icon">
                          <Filter className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Filter by Department</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => setFilterDept("all")}>All Departments</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setFilterDept("Engineering")}>Engineering</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setFilterDept("Marketing")}>Marketing</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setFilterDept("Sales")}>Sales</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setFilterDept("Product")}>Product</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setFilterDept("HR")}>HR</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Employee</TableHead>
                        <TableHead>ID</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {/* <CHANGE> Display filtered employees */}
                      {filteredEmployees.map((employee) => (
                        <TableRow key={employee.id}>
                          <TableCell>
                            <div>
                              <div className="font-medium">{employee.name}</div>
                              <div className="text-sm text-muted-foreground">{employee.email}</div>
                            </div>
                          </TableCell>
                          <TableCell className="font-mono text-xs">{employee.id}</TableCell>
                          <TableCell>{employee.dept}</TableCell>
                          <TableCell>{employee.role}</TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                employee.status === "Active"
                                  ? "default"
                                  : employee.status === "On Leave"
                                    ? "secondary"
                                    : "outline"
                              }
                            >
                              {employee.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            {/* <CHANGE> Made dropdown actions functional */}
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreHorizontal className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                <DropdownMenuItem
                                  onClick={() => {
                                    toast({
                                      title: "Profile View",
                                      description: `Viewing profile for ${employee.name}`,
                                    })
                                  }}
                                >
                                  View Profile
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  onClick={() => {
                                    setSelectedEmployee({ ...employee })
                                    setEditDialogOpen(true)
                                  }}
                                >
                                  Edit Details
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  className="text-destructive"
                                  onClick={() => handleTerminateEmployee(employee.id)}
                                >
                                  Terminate
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </main>
          </Suspense>
        </SidebarInset>
      </div>

      {/* <CHANGE> Added Add Employee Dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Employee</DialogTitle>
            <DialogDescription>Fill in the employee details below</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={newEmployee.name}
                onChange={(e) => setNewEmployee({ ...newEmployee, name: e.target.value })}
                placeholder="John Doe"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={newEmployee.email}
                onChange={(e) => setNewEmployee({ ...newEmployee, email: e.target.value })}
                placeholder="john@dayflow.com"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="dept">Department</Label>
              <Select value={newEmployee.dept} onValueChange={(val) => setNewEmployee({ ...newEmployee, dept: val })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Sales">Sales</SelectItem>
                  <SelectItem value="Product">Product</SelectItem>
                  <SelectItem value="HR">HR</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="role">Job Role</Label>
              <Input
                id="role"
                value={newEmployee.role}
                onChange={(e) => setNewEmployee({ ...newEmployee, role: e.target.value })}
                placeholder="Frontend Developer"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddEmployee}>Add Employee</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* <CHANGE> Added Edit Employee Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Employee Details</DialogTitle>
            <DialogDescription>Update the employee information below</DialogDescription>
          </DialogHeader>
          {selectedEmployee && (
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="edit-name">Full Name</Label>
                <Input
                  id="edit-name"
                  value={selectedEmployee.name}
                  onChange={(e) => setSelectedEmployee({ ...selectedEmployee, name: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-email">Email</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={selectedEmployee.email}
                  onChange={(e) => setSelectedEmployee({ ...selectedEmployee, email: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-dept">Department</Label>
                <Select
                  value={selectedEmployee.dept}
                  onValueChange={(val) => setSelectedEmployee({ ...selectedEmployee, dept: val })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="Product">Product</SelectItem>
                    <SelectItem value="HR">HR</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-role">Job Role</Label>
                <Input
                  id="edit-role"
                  value={selectedEmployee.role}
                  onChange={(e) => setSelectedEmployee({ ...selectedEmployee, role: e.target.value })}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-status">Status</Label>
                <Select
                  value={selectedEmployee.status}
                  onValueChange={(val) => setSelectedEmployee({ ...selectedEmployee, status: val })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="On Leave">On Leave</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleEditEmployee}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  )
}
