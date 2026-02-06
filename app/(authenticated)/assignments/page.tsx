"use client"

import { useState } from "react"
import { Search, Shield, Key, ShieldCheck, AlertTriangle, Plus, X, Save } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { mockRoles, mockPermissions } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

export default function AssignmentsPage() {
  const [selectedRoleId, setSelectedRoleId] = useState<string | null>("2")
  const [roleSearch, setRoleSearch] = useState("")
  const [permSearch, setPermSearch] = useState("")
  const [addOpen, setAddOpen] = useState(false)
  const [sodWarning, setSodWarning] = useState(false)
  const [unsavedChanges, setUnsavedChanges] = useState(0)

  const selectedRole = mockRoles.find((r) => r.id === selectedRoleId)
  const filteredRoles = mockRoles.filter(
    (r) =>
      r.name.toLowerCase().includes(roleSearch.toLowerCase()) ||
      r.department.toLowerCase().includes(roleSearch.toLowerCase())
  )

  const assignedPerms = mockPermissions.filter((p) =>
    p.name.toLowerCase().includes(permSearch.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">Role-Permission Assignment</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage role permissions and check SoD compliance</p>
        </div>
        <Button disabled={unsavedChanges === 0}>
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      {/* Info Banner */}
      <div className="flex items-start gap-3 rounded-lg border border-blue-500/20 bg-blue-500/5 px-4 py-3">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
        <p className="text-sm text-foreground">
          Select a role on the left to view and manage its permissions. Changes are tracked in the audit log.
        </p>
      </div>

      {/* Dual Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left Panel - Roles */}
        <Card className="flex flex-col">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Roles</CardTitle>
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search roles..." className="pl-9" value={roleSearch} onChange={(e) => setRoleSearch(e.target.value)} />
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-[500px]">
              <div className="flex flex-col gap-0.5 px-3 pb-3">
                {filteredRoles.map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    className={cn(
                      "flex items-center gap-3 rounded-md px-3 py-2.5 text-left transition-colors",
                      selectedRoleId === role.id
                        ? "bg-primary text-primary-foreground"
                        : "hover:bg-accent"
                    )}
                    onClick={() => setSelectedRoleId(role.id)}
                  >
                    <Shield className={cn("h-4 w-4 shrink-0", selectedRoleId === role.id ? "text-primary-foreground" : "text-purple-600")} />
                    <div>
                      <p className={cn("text-sm font-medium", selectedRoleId === role.id ? "text-primary-foreground" : "text-foreground")}>{role.name}</p>
                      <p className={cn("text-xs", selectedRoleId === role.id ? "text-primary-foreground/70" : "text-muted-foreground")}>
                        {role.usersCount} users, {role.permissionsCount} perms
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Right Panel - Permissions */}
        <Card className="flex flex-col">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Permissions</CardTitle>
            {selectedRole && (
              <p className="text-sm text-foreground">
                Currently Managing: <Shield className="inline h-3.5 w-3.5 text-purple-600" /> <strong>{selectedRole.name}</strong> - {selectedRole.permissionsCount} permissions assigned
              </p>
            )}
            <div className="relative mt-2">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search permissions..." className="pl-9" value={permSearch} onChange={(e) => setPermSearch(e.target.value)} />
            </div>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <Tabs defaultValue="assigned" className="px-4">
              <TabsList className="w-full">
                <TabsTrigger value="assigned" className="flex-1">Assigned ({assignedPerms.length})</TabsTrigger>
                <TabsTrigger value="available" className="flex-1">Available</TabsTrigger>
                <TabsTrigger value="inherited" className="flex-1">Inherited (89)</TabsTrigger>
              </TabsList>
              <TabsContent value="assigned">
                <ScrollArea className="h-[380px]">
                  <div className="flex flex-col gap-1 py-2">
                    {assignedPerms.map((perm) => (
                      <div key={perm.id} className="group flex items-center gap-3 rounded-md px-2 py-1.5 hover:bg-accent">
                        <Checkbox checked className="data-[state=checked]:bg-primary" />
                        <Key className="h-3.5 w-3.5 text-amber-600" />
                        <span className="flex-1 text-sm text-foreground">
                          {perm.system} - {perm.name} ({perm.type})
                        </span>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 opacity-0 group-hover:opacity-100"
                          onClick={() => setUnsavedChanges((c) => c + 1)}
                        >
                          <X className="h-3 w-3 text-muted-foreground" />
                          <span className="sr-only">Remove</span>
                        </Button>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>
              <TabsContent value="available">
                <div className="py-8 text-center text-sm text-muted-foreground">
                  1,999 permissions available for assignment
                </div>
              </TabsContent>
              <TabsContent value="inherited">
                <div className="py-8 text-center text-sm text-muted-foreground">
                  89 permissions inherited from parent role (Employee)
                </div>
              </TabsContent>
            </Tabs>

            <div className="border-t border-border px-4 py-3 flex flex-col gap-2">
              <div className="flex gap-2">
                <Button size="sm" onClick={() => setAddOpen(true)}>
                  <Plus className="mr-1 h-3 w-3" />
                  Add Permissions
                </Button>
                <Button size="sm" variant="outline">
                  <Plus className="mr-1 h-3 w-3" />
                  Add Bundle
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">Unsaved Changes: {unsavedChanges}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* SoD Checker Banner */}
      <div className="flex items-center gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-4 py-3">
        <ShieldCheck className="h-4 w-4 text-emerald-600" />
        <span className="text-sm font-medium text-foreground">SoD Checker: No conflicts detected</span>
      </div>

      {/* Add Permissions Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Add Permissions</DialogTitle>
          </DialogHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search available permissions..." className="pl-9" />
          </div>
          <ScrollArea className="h-64">
            <div className="flex flex-col gap-1">
              {mockPermissions.slice(0, 10).map((perm) => (
                <label key={perm.id} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-accent cursor-pointer">
                  <Checkbox
                    onCheckedChange={(checked) => {
                      if (checked && perm.id === "3") {
                        setSodWarning(true)
                        setAddOpen(false)
                      }
                    }}
                  />
                  <Key className="h-3.5 w-3.5 text-amber-600" />
                  <span className="text-sm text-foreground">{perm.system} - {perm.name} ({perm.type})</span>
                </label>
              ))}
            </div>
          </ScrollArea>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={() => { setAddOpen(false); setUnsavedChanges((c) => c + 1) }}>Add Selected</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* SoD Conflict Dialog */}
      <Dialog open={sodWarning} onOpenChange={setSodWarning}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              Segregation of Duties Conflict Detected
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4">
            <p className="text-sm text-foreground">
              You are attempting to add: <Key className="inline h-3.5 w-3.5 text-amber-600" /> <strong>ERP - Journal Entries (Approve)</strong>
            </p>
            <p className="text-sm text-foreground">
              To role: <Shield className="inline h-3.5 w-3.5 text-purple-600" /> <strong>Finance Analyst</strong>
            </p>
            <div className="rounded-md bg-amber-500/10 border border-amber-500/20 px-3 py-2">
              <p className="text-sm text-foreground">
                This role already has: <Key className="inline h-3.5 w-3.5 text-amber-600" /> <strong>ERP - Journal Entries (Create)</strong>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                A user should not be able to both create and approve journal entries.
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">Recommended actions:</p>
              <ul className="mt-1 list-disc pl-5 text-sm text-muted-foreground">
                <li>Remove the conflicting permission first</li>
                <li>Create a separate role for approval authority</li>
                <li>Request a formal SoD exception with justification</li>
              </ul>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setSodWarning(false)}>Cancel Addition</Button>
            <Button variant="destructive" onClick={() => setSodWarning(false)}>Request SoD Exception</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
