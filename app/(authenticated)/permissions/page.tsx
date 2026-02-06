"use client"

import { useState } from "react"
import { Search, Key, Shield, AlertTriangle, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockPermissions } from "@/lib/mock-data"
import type { Permission } from "@/lib/types"

const typeColors: Record<string, string> = {
  read: "bg-blue-500/10 text-blue-600 border-blue-500/20",
  create: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  update: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  delete: "bg-destructive/10 text-destructive border-destructive/20",
  approve: "bg-purple-500/10 text-purple-600 border-purple-500/20",
  export: "bg-muted text-muted-foreground border-border",
}

export default function PermissionsPage() {
  const [search, setSearch] = useState("")
  const [selectedPerm, setSelectedPerm] = useState<Permission | null>(null)

  // Group permissions by system
  const systems = [...new Set(mockPermissions.map((p) => p.system))]
  const grouped = systems.map((system) => ({
    system,
    permissions: mockPermissions.filter((p) => p.system === system),
  }))

  const filteredGrouped = grouped
    .map((g) => ({
      ...g,
      permissions: g.permissions.filter(
        (p) =>
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.system.toLowerCase().includes(search.toLowerCase()) ||
          p.type.toLowerCase().includes(search.toLowerCase())
      ),
    }))
    .filter((g) => g.permissions.length > 0)

  const totalPerms = mockPermissions.length
  const systemsCount = systems.length
  const unusedCount = 23

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Permissions Catalog</h1>
        <p className="mt-1 text-sm text-muted-foreground">Browse and manage all system permissions</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
              <Key className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">2,341</p>
              <p className="text-xs text-muted-foreground">Total Perms</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">48</p>
              <p className="text-xs text-muted-foreground">Systems</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
              <Shield className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">156</p>
              <p className="text-xs text-muted-foreground">Roles Using</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-destructive/10">
              <AlertTriangle className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">{unusedCount}</p>
              <p className="text-xs text-muted-foreground">Unused (90d)</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search permissions..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <Tabs defaultValue="table">
        <TabsList>
          <TabsTrigger value="table">Table</TabsTrigger>
          <TabsTrigger value="tree">Tree</TabsTrigger>
          <TabsTrigger value="bundles">Bundles</TabsTrigger>
        </TabsList>

        <TabsContent value="table" className="mt-4">
          {/* Accordion by system */}
          <Accordion type="multiple" defaultValue={[systems[0], systems[1]]} className="flex flex-col gap-3">
            {filteredGrouped.map((group) => (
              <AccordionItem key={group.system} value={group.system} className="rounded-lg border border-border overflow-hidden">
                <AccordionTrigger className="px-4 py-3 hover:no-underline hover:bg-accent/50">
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-foreground">{group.system}</span>
                    <Badge variant="secondary">{group.permissions.length} permissions</Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="p-0">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Permission Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="hidden sm:table-cell">Roles</TableHead>
                        <TableHead className="hidden sm:table-cell">Users</TableHead>
                        <TableHead className="hidden md:table-cell">Resource</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {group.permissions.map((perm) => (
                        <TableRow key={perm.id} className="cursor-pointer" onClick={() => setSelectedPerm(perm)}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Key className="h-3.5 w-3.5 text-amber-600" />
                              <span className="text-sm font-medium text-foreground">{perm.name}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className={typeColors[perm.type] ?? ""}>
                              {perm.type.charAt(0).toUpperCase() + perm.type.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell className="hidden sm:table-cell text-sm text-foreground">{perm.rolesCount}</TableCell>
                          <TableCell className="hidden sm:table-cell text-sm text-foreground">{perm.usersCount.toLocaleString()}</TableCell>
                          <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{perm.resource}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </TabsContent>

        <TabsContent value="tree" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col gap-4">
                {systems.map((system) => (
                  <div key={system}>
                    <p className="font-medium text-foreground">{system}</p>
                    <div className="ml-4 mt-1 flex flex-col gap-1 border-l border-border pl-4">
                      {mockPermissions
                        .filter((p) => p.system === system)
                        .map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            className="flex items-center gap-2 rounded px-2 py-1 text-left text-sm hover:bg-accent"
                            onClick={() => setSelectedPerm(p)}
                          >
                            <Key className="h-3 w-3 text-amber-600" />
                            <span className="text-foreground">{p.name}</span>
                            <Badge variant="outline" className={`text-[10px] ${typeColors[p.type]}`}>{p.type}</Badge>
                          </button>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bundles" className="mt-4">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { name: "Basic Employee Bundle", perms: 89, desc: "Email, Intranet, Time Tracking, Leave Requests" },
              { name: "Finance Core Bundle", perms: 45, desc: "Financial Reports, Budget View, Expense Tracking" },
              { name: "Engineering Tools Bundle", perms: 67, desc: "Code Repo, CI/CD, Cloud Resources, Wiki" },
              { name: "CRM Standard Bundle", perms: 34, desc: "Accounts Read, Contacts Read, Opportunities" },
            ].map((bundle) => (
              <Card key={bundle.name} className="cursor-pointer hover:border-primary/30 transition-colors">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-foreground">{bundle.name}</p>
                    <Badge variant="secondary">{bundle.perms} perms</Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{bundle.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Permission Detail Sheet */}
      <Sheet open={!!selectedPerm} onOpenChange={() => setSelectedPerm(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {selectedPerm && (
            <>
              <SheetHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                    <Key className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <SheetTitle>{selectedPerm.system} - {selectedPerm.name} ({selectedPerm.type})</SheetTitle>
                  </div>
                </div>
              </SheetHeader>

              <div className="mt-6 flex flex-col gap-4">
                <Card>
                  <CardContent className="grid grid-cols-2 gap-3 p-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">System</p>
                      <p className="font-medium text-foreground">{selectedPerm.system}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Type</p>
                      <Badge variant="outline" className={typeColors[selectedPerm.type]}>{selectedPerm.type}</Badge>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Resource</p>
                      <p className="font-medium text-foreground">{selectedPerm.resource}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Data Classification</p>
                      <Badge variant="outline">{selectedPerm.dataClassification}</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Tabs defaultValue="roles">
                  <TabsList className="w-full">
                    <TabsTrigger value="roles" className="flex-1">Roles ({selectedPerm.rolesCount})</TabsTrigger>
                    <TabsTrigger value="users" className="flex-1">Users ({selectedPerm.usersCount})</TabsTrigger>
                    <TabsTrigger value="audit" className="flex-1">Audit Log</TabsTrigger>
                  </TabsList>
                  <TabsContent value="roles" className="mt-3">
                    <div className="flex flex-col gap-2">
                      {["Finance Analyst", "Senior Finance Analyst", "Super Admin"].map((role) => (
                        <div key={role} className="flex items-center gap-2 rounded-md border border-border px-3 py-2">
                          <Shield className="h-4 w-4 text-purple-600" />
                          <span className="text-sm text-foreground">{role}</span>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="users" className="mt-3">
                    <p className="py-4 text-center text-sm text-muted-foreground">
                      {selectedPerm.usersCount.toLocaleString()} users have this permission
                    </p>
                  </TabsContent>
                  <TabsContent value="audit" className="mt-3">
                    <p className="py-4 text-center text-sm text-muted-foreground">
                      No recent changes to this permission
                    </p>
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
