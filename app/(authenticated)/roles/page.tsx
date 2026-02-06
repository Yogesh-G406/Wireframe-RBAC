"use client"

import { useState } from "react"
import {
  Search,
  Plus,
  Shield,
  AlertTriangle,
  MoreVertical,
  ChevronDown,
  ArrowUpDown,
  Users,
  Key,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockRoles, mockUsers, mockPermissions } from "@/lib/mock-data"
import type { Role } from "@/lib/types"
import { cn } from "@/lib/utils"

export default function RolesPage() {
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [sortField, setSortField] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc")

  const filteredRoles = mockRoles
    .filter((r) => {
      const matchSearch =
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.code.toLowerCase().includes(search.toLowerCase()) ||
        r.department.toLowerCase().includes(search.toLowerCase())
      const matchTab =
        activeTab === "all" ||
        (activeTab === "department" && r.type === "organizational") ||
        (activeTab === "functional" && r.type === "functional") ||
        (activeTab === "temporary" && r.type === "temporary") ||
        (activeTab === "inactive" && r.status === "inactive")
      return matchSearch && matchTab
    })
    .sort((a, b) => {
      if (!sortField) return 0
      const aVal = a[sortField as keyof Role] ?? ""
      const bVal = b[sortField as keyof Role] ?? ""
      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDir === "asc" ? aVal - bVal : bVal - aVal
      }
      return sortDir === "asc"
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal))
    })

  const toggleSort = (field: string) => {
    if (sortField === field) {
      setSortDir(sortDir === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDir("asc")
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">Roles Management</h1>
          <p className="mt-1 text-sm text-muted-foreground">Create and manage RBAC roles</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Role
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
              <Shield className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">156</p>
              <p className="text-xs text-muted-foreground">Total Roles</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
              <Users className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">4,982</p>
              <p className="text-xs text-muted-foreground">Users Assigned</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
              <Key className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">2,341</p>
              <p className="text-xs text-muted-foreground">Perms Assigned</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
              <AlertTriangle className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">3</p>
              <p className="text-xs text-muted-foreground">SoD Conflicts</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search + Tabs */}
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search roles..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All Roles</TabsTrigger>
            <TabsTrigger value="department">Department</TabsTrigger>
            <TabsTrigger value="functional">Functional</TabsTrigger>
            <TabsTrigger value="temporary">Temporary</TabsTrigger>
            <TabsTrigger value="inactive">Inactive</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <Button variant="ghost" size="sm" className="h-auto p-0 font-medium" onClick={() => toggleSort("name")}>
                    Role Name <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead className="hidden md:table-cell">
                  <Button variant="ghost" size="sm" className="h-auto p-0 font-medium" onClick={() => toggleSort("department")}>
                    Department <ArrowUpDown className="ml-1 h-3 w-3" />
                  </Button>
                </TableHead>
                <TableHead>Users</TableHead>
                <TableHead className="hidden sm:table-cell">Perms</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRoles.map((role) => (
                <TableRow key={role.id} className="cursor-pointer" onClick={() => setSelectedRole(role)}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-purple-600" />
                      <div>
                        <p className="font-medium text-foreground">{role.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {role.code}
                          {role.parentRole && ` | Parent: ${role.parentRole}`}
                          {role.sodConflicts && role.sodConflicts > 0 && (
                            <span className="ml-1 inline-flex items-center gap-0.5 text-amber-600">
                              <AlertTriangle className="h-3 w-3" />
                              {role.sodConflicts} SoD conflicts
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-foreground">{role.department}</TableCell>
                  <TableCell className="text-sm text-foreground">{role.usersCount}</TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-foreground">
                    {role.permissionsCount === 2341 ? "All" : role.permissionsCount}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={role.status === "active" ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" : "bg-muted text-muted-foreground"}>
                      {role.status === "active" ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreVertical className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={(e) => { e.stopPropagation(); setSelectedRole(role) }}>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="border-t border-border px-4 py-3">
          <p className="text-sm text-muted-foreground">Showing 1-{filteredRoles.length} of 156 roles</p>
        </div>
      </Card>

      {/* Role Detail Sheet */}
      <Sheet open={!!selectedRole} onOpenChange={() => setSelectedRole(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {selectedRole && (
            <>
              <SheetHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
                    <Shield className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <SheetTitle>{selectedRole.name}</SheetTitle>
                    <p className="font-mono text-sm text-muted-foreground">{selectedRole.code}</p>
                  </div>
                </div>
              </SheetHeader>

              <div className="mt-6 flex flex-col gap-4">
                <Card>
                  <CardContent className="grid grid-cols-2 gap-3 p-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Status</p>
                      <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">Active</Badge>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Created</p>
                      <p className="font-medium text-foreground">{selectedRole.createdAt}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Owner</p>
                      <p className="font-medium text-foreground">{selectedRole.owner}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Last Modified</p>
                      <p className="font-medium text-foreground">{selectedRole.lastModified}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <p className="text-sm text-foreground">{selectedRole.description}</p>
                  </CardContent>
                </Card>

                <Tabs defaultValue="overview">
                  <TabsList className="w-full">
                    <TabsTrigger value="overview" className="flex-1">Overview</TabsTrigger>
                    <TabsTrigger value="users" className="flex-1">Users ({selectedRole.usersCount})</TabsTrigger>
                    <TabsTrigger value="perms" className="flex-1">Perms ({selectedRole.permissionsCount})</TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview" className="mt-3 flex flex-col gap-4">
                    {/* Hierarchy */}
                    {selectedRole.parentRole && (
                      <Card>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-sm">Hierarchy</CardTitle>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center gap-1 py-2">
                          <Badge variant="outline">{selectedRole.parentRole}</Badge>
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                          <Badge className="bg-purple-500/10 text-purple-600 border border-purple-500/20">
                            {selectedRole.name}
                          </Badge>
                          {selectedRole.childRoles?.map((child) => (
                            <div key={child} className="flex flex-col items-center gap-1">
                              <ChevronDown className="h-4 w-4 text-muted-foreground" />
                              <Badge variant="outline">{child}</Badge>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    )}

                    {/* Sample assigned users */}
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm">Assigned Users</CardTitle>
                      </CardHeader>
                      <CardContent className="flex flex-col gap-2">
                        {mockUsers.slice(0, 3).map((u) => (
                          <div key={u.id} className="flex items-center gap-2 text-sm">
                            <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-xs text-primary">
                              {u.avatar}
                            </div>
                            <span className="text-foreground">{u.fullName}</span>
                          </div>
                        ))}
                        <Button variant="link" size="sm" className="h-auto justify-start p-0 text-xs">
                          View All {selectedRole.usersCount} Users
                        </Button>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="users" className="mt-3">
                    <div className="flex flex-col gap-2">
                      {mockUsers.slice(0, 5).map((u) => (
                        <div key={u.id} className="flex items-center gap-3 rounded-md border border-border px-3 py-2">
                          <div className="h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center text-xs text-primary">
                            {u.avatar}
                          </div>
                          <div>
                            <p className="text-sm font-medium text-foreground">{u.fullName}</p>
                            <p className="text-xs text-muted-foreground">Via: AD Group | Since: Jan 2025</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="perms" className="mt-3">
                    <div className="flex flex-col gap-2">
                      {mockPermissions.slice(0, 5).map((p) => (
                        <div key={p.id} className="flex items-center gap-2 rounded-md border border-border px-3 py-2">
                          <Key className="h-4 w-4 text-amber-600" />
                          <span className="text-sm text-foreground">
                            {p.system} - {p.name} ({p.type})
                          </span>
                        </div>
                      ))}
                      <Button variant="link" size="sm" className="h-auto justify-start p-0 text-xs">
                        View All {selectedRole.permissionsCount} Permissions
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="flex gap-2">
                  <Button className="flex-1">Edit Role</Button>
                  <Button variant="outline" className="flex-1 bg-transparent">Duplicate</Button>
                  <Button variant="destructive" className="flex-1">Deactivate</Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      {/* Create Role Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create New Role</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="role-name">Role Name *</Label>
              <Input id="role-name" placeholder="e.g., Finance Manager" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="role-code">Role Code *</Label>
              <Input id="role-code" placeholder="Auto-generated" />
              <p className="text-xs text-muted-foreground">Will be auto-generated from role name and department</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>Department *</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="finance">Finance</SelectItem>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="hr">HR</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="it">IT</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Role Type *</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select..." /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="functional">Functional</SelectItem>
                    <SelectItem value="organizational">Organizational</SelectItem>
                    <SelectItem value="temporary">Temporary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea id="description" placeholder="Describe the purpose and scope of this role..." className="min-h-[80px]" maxLength={500} />
              <p className="text-right text-xs text-muted-foreground">0/500</p>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Parent Role</Label>
              <Select>
                <SelectTrigger><SelectValue placeholder="None (top-level role)" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {mockRoles.map((r) => (
                    <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="rounded-md bg-blue-500/5 border border-blue-500/20 px-3 py-2">
                <p className="text-xs text-foreground">This role will inherit all permissions from the selected parent role</p>
              </div>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button onClick={() => setCreateOpen(false)}>Create Role</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
