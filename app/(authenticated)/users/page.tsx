"use client"

import { useState } from "react"
import { Search, Download, Info, Shield, AlertTriangle, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockUsers } from "@/lib/mock-data"
import type { User } from "@/lib/types"
import { cn } from "@/lib/utils"

const statusConfig = {
  active: { label: "Active", className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
  inactive: { label: "Inactive", className: "bg-amber-500/10 text-amber-600 border-amber-500/20" },
  terminated: { label: "Terminated", className: "bg-destructive/10 text-destructive border-destructive/20" },
  temporary: { label: "Temporary", className: "bg-muted text-muted-foreground border-border" },
}

export default function UsersPage() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [deptFilter, setDeptFilter] = useState("all")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  const departments = [...new Set(mockUsers.map((u) => u.department))]

  const filteredUsers = mockUsers.filter((u) => {
    const matchSearch =
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.department.toLowerCase().includes(search.toLowerCase())
    const matchStatus = statusFilter === "all" || u.status === statusFilter
    const matchDept = deptFilter === "all" || u.department === deptFilter
    return matchSearch && matchStatus && matchDept
  })

  const counts = {
    total: mockUsers.length,
    active: mockUsers.filter((u) => u.status === "active").length,
    inactive: mockUsers.filter((u) => u.status === "inactive").length,
    terminated: mockUsers.filter((u) => u.status === "terminated").length,
    temporary: mockUsers.filter((u) => u.status === "temporary").length,
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">User Directory</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage and view all users synced from Active Directory</p>
      </div>

      {/* Info Banner */}
      <div className="flex items-start gap-3 rounded-lg border border-blue-500/20 bg-blue-500/5 px-4 py-3">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
        <p className="text-sm text-foreground">
          Users are synced from Active Directory. To modify user attributes, update them in AD and wait for sync (every 5 minutes).
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {[
          { label: "Total Users", value: counts.total.toLocaleString(), color: "text-foreground" },
          { label: "Active", value: counts.active.toLocaleString(), color: "text-emerald-600" },
          { label: "Inactive", value: counts.inactive.toString(), color: "text-amber-600" },
          { label: "Terminated", value: counts.terminated.toString(), color: "text-destructive" },
          { label: "Temporary", value: counts.temporary.toString(), color: "text-muted-foreground" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={deptFilter} onValueChange={setDeptFilter}>
          <SelectTrigger className="w-full sm:w-40">
            <SelectValue placeholder="Department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Departments</SelectItem>
            {departments.map((d) => (
              <SelectItem key={d} value={d}>{d}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full sm:w-36">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
            <SelectItem value="terminated">Terminated</SelectItem>
            <SelectItem value="temporary">Temporary</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export
        </Button>
      </div>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead className="hidden sm:table-cell">Department</TableHead>
                <TableHead>Roles</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => {
                const status = statusConfig[user.status]
                return (
                  <TableRow
                    key={user.id}
                    className={cn(
                      "cursor-pointer",
                      user.status === "terminated" && "bg-destructive/5",
                      user.status === "inactive" && "bg-amber-500/5"
                    )}
                    onClick={() => setSelectedUser(user)}
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary/10 text-primary text-xs">
                            {user.avatar}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-foreground">{user.fullName}</p>
                          <p className="text-xs text-muted-foreground md:hidden">{user.email}</p>
                          <p className="text-xs text-muted-foreground">
                            Employee ID: {user.employeeId} | Last Login: {user.lastLogin}
                          </p>
                          {user.status === "inactive" && (
                            <p className="flex items-center gap-1 text-xs text-amber-600">
                              <AlertTriangle className="h-3 w-3" />
                              Dormant account - scheduled for review
                            </p>
                          )}
                          {user.status === "terminated" && (
                            <p className="text-xs text-destructive">
                              Terminated: {user.terminatedDate} | All access revoked
                            </p>
                          )}
                          {user.status === "temporary" && user.contractEnd && (
                            <p className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              Contract End: {user.contractEnd}
                            </p>
                          )}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <span className="text-sm text-muted-foreground">{user.email}</span>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                      <span className="text-sm text-foreground">{user.department}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Shield className="h-3.5 w-3.5 text-purple-600" />
                        <span className="text-sm text-foreground">{user.roles.length}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={status.className}>
                        {status.label}
                      </Badge>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
        <div className="border-t border-border px-4 py-3">
          <p className="text-sm text-muted-foreground">
            Showing 1-{filteredUsers.length} of {counts.total.toLocaleString()} users
          </p>
        </div>
      </Card>

      {/* User Detail Sheet */}
      <Sheet open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {selectedUser && (
            <>
              <SheetHeader>
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {selectedUser.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <SheetTitle>{selectedUser.fullName}</SheetTitle>
                    <p className="text-sm text-muted-foreground">{selectedUser.email}</p>
                  </div>
                </div>
              </SheetHeader>

              <div className="mt-6 flex flex-col gap-4">
                {/* Info Card */}
                <Card>
                  <CardContent className="grid grid-cols-2 gap-3 p-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Status</p>
                      <Badge variant="outline" className={statusConfig[selectedUser.status].className}>
                        {statusConfig[selectedUser.status].label}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Department</p>
                      <p className="font-medium text-foreground">{selectedUser.department}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Employee ID</p>
                      <p className="font-medium text-foreground">{selectedUser.employeeId}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Manager</p>
                      <p className="font-medium text-foreground">{selectedUser.manager}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Last Login</p>
                      <p className="font-medium text-foreground">{selectedUser.lastLogin}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Username</p>
                      <p className="font-mono text-foreground">{selectedUser.username}</p>
                    </div>
                  </CardContent>
                </Card>

                <Tabs defaultValue="roles">
                  <TabsList className="w-full">
                    <TabsTrigger value="roles" className="flex-1">Roles ({selectedUser.roles.length})</TabsTrigger>
                    <TabsTrigger value="groups" className="flex-1">AD Groups</TabsTrigger>
                  </TabsList>
                  <TabsContent value="roles" className="mt-3">
                    <div className="flex flex-col gap-2">
                      {selectedUser.roles.length === 0 ? (
                        <p className="py-4 text-center text-sm text-muted-foreground">No roles assigned</p>
                      ) : (
                        selectedUser.roles.map((role) => (
                          <div key={role} className="flex items-center gap-2 rounded-md border border-border px-3 py-2">
                            <Shield className="h-4 w-4 text-purple-600" />
                            <span className="text-sm font-medium text-foreground">{role}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </TabsContent>
                  <TabsContent value="groups" className="mt-3">
                    <div className="flex flex-col gap-2">
                      {selectedUser.adGroups.map((group) => (
                        <div key={group} className="flex items-center gap-2 rounded-md border border-border px-3 py-2">
                          <span className="text-sm font-mono text-foreground">{group}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
