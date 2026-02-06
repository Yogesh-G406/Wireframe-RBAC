"use client"

import { useState } from "react"
import { Search, Building2, Shield, AlertTriangle, Info, Plus } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { mockADGroups, mockRoles } from "@/lib/mock-data"

export default function ADGroupsPage() {
  const [search, setSearch] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [createOpen, setCreateOpen] = useState(false)

  const filtered = mockADGroups.filter((g) => {
    const matchSearch =
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.mappedRole.toLowerCase().includes(search.toLowerCase())
    const matchTab =
      activeTab === "all" ||
      (activeTab === "active" && g.status === "active") ||
      (activeTab === "inactive" && g.status === "inactive")
    return matchSearch && matchTab
  })

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground md:text-3xl">AD Group Mapping</h1>
          <p className="mt-1 text-sm text-muted-foreground">Map Active Directory groups to RBAC roles</p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Mapping
        </Button>
      </div>

      {/* Info Banner */}
      <div className="flex items-start gap-3 rounded-lg border border-blue-500/20 bg-blue-500/5 px-4 py-3">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
        <p className="text-sm text-foreground">
          When users are added to AD groups, they automatically receive the mapped RBAC roles. Changes sync within 5 minutes.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "AD Groups", value: "156", color: "text-foreground" },
          { label: "Active Mappings", value: "142", color: "text-emerald-600" },
          { label: "Users Affected", value: "4,945", color: "text-blue-600" },
          { label: "Unmapped Groups", value: "14", color: "text-amber-600" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search + Tabs */}
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search mappings..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="all">All Mappings</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="inactive">Inactive</TabsTrigger>
            <TabsTrigger value="unmapped">Unmapped AD Groups</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>AD Group</TableHead>
                <TableHead className="w-10" />
                <TableHead>RBAC Role</TableHead>
                <TableHead className="hidden sm:table-cell">Users</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((group) => (
                <TableRow key={group.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-emerald-600" />
                      <div>
                        <p className="font-medium text-foreground">{group.name}</p>
                        <p className="font-mono text-xs text-muted-foreground">{group.dn}</p>
                        <p className="text-xs text-muted-foreground">Created: {group.createdAt} | Last Sync: {group.lastSync}</p>
                        {group.nested && (
                          <p className="flex items-center gap-1 text-xs text-amber-600">
                            <AlertTriangle className="h-3 w-3" />
                            Nested groups: {group.nestedCount} child groups included
                          </p>
                        )}
                        {group.description && (
                          <p className="text-xs text-muted-foreground">{group.description}</p>
                        )}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-muted-foreground">{"\u2192"}</span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-purple-600" />
                      <span className="font-medium text-foreground">{group.mappedRole}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-foreground">{group.usersCount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">Active</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Create Mapping Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Create AD Group Mapping</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-6">
            <div>
              <Label className="text-sm font-medium">1. Select AD Group</Label>
              <RadioGroup className="mt-2 flex flex-col gap-2">
                {["Consulting-Senior", "Marketing-Managers", "Legal-Compliance"].map((group) => (
                  <div key={group} className="flex items-center gap-3 rounded-md border border-border px-3 py-2">
                    <RadioGroupItem value={group} id={group} />
                    <Label htmlFor={group} className="flex items-center gap-2 cursor-pointer">
                      <Building2 className="h-4 w-4 text-emerald-600" />
                      {group}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div>
              <Label className="text-sm font-medium">2. Select RBAC Role</Label>
              <RadioGroup className="mt-2 flex flex-col gap-2">
                {mockRoles.slice(0, 5).map((role) => (
                  <div key={role.id} className="flex items-center gap-3 rounded-md border border-border px-3 py-2">
                    <RadioGroupItem value={role.id} id={`role-${role.id}`} />
                    <Label htmlFor={`role-${role.id}`} className="flex items-center gap-2 cursor-pointer">
                      <Shield className="h-4 w-4 text-purple-600" />
                      {role.name}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Checkbox id="nested" />
                <Label htmlFor="nested" className="text-sm">Include nested groups</Label>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="auto-activate" defaultChecked />
                <Label htmlFor="auto-activate" className="text-sm">Auto-activate mapping</Label>
              </div>
            </div>

            <div className="rounded-md bg-blue-500/5 border border-blue-500/20 px-3 py-2">
              <p className="text-sm text-foreground">Impact: 28 users will receive the selected role</p>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button onClick={() => setCreateOpen(false)}>Create Mapping</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
