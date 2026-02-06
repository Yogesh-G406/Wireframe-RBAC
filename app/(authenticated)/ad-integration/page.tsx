"use client"

import { useState } from "react"
import { RefreshCw, Settings, AlertTriangle, CheckCircle2, ArrowRight } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { mockDomainControllers, mockSyncEvents, attributeMappings } from "@/lib/mock-data"

export default function ADIntegrationPage() {
  const [syncing, setSyncing] = useState(false)

  const handleSync = () => {
    setSyncing(true)
    setTimeout(() => setSyncing(false), 3000)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Active Directory Integration</h1>
        <p className="mt-1 text-sm text-muted-foreground">Manage AD synchronization and configuration</p>
      </div>

      {/* Warning Banner */}
      <div className="flex items-start gap-3 rounded-lg border border-amber-500/20 bg-amber-500/5 px-4 py-3">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <p className="text-sm text-foreground">Super Admin and Security Admin only</p>
      </div>

      <Tabs defaultValue="sync">
        <TabsList>
          <TabsTrigger value="sync">Sync Status</TabsTrigger>
          <TabsTrigger value="config">Configuration</TabsTrigger>
          <TabsTrigger value="mapping">Attribute Mapping</TabsTrigger>
          <TabsTrigger value="logs">Logs</TabsTrigger>
        </TabsList>

        <TabsContent value="sync" className="mt-4 flex flex-col gap-6">
          {/* Connection Status */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Connection Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-emerald-500" />
                  <span className="text-sm font-medium text-foreground">Connection Status: HEALTHY</span>
                </div>
                <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                  <div className="flex justify-between rounded-md bg-muted px-3 py-2">
                    <span className="text-muted-foreground">Last Full Sync</span>
                    <span className="font-medium text-foreground">Today at 2:00 AM (Success)</span>
                  </div>
                  <div className="flex justify-between rounded-md bg-muted px-3 py-2">
                    <span className="text-muted-foreground">Last Delta Sync</span>
                    <span className="font-medium text-foreground">2 minutes ago (Success)</span>
                  </div>
                  <div className="flex justify-between rounded-md bg-muted px-3 py-2 sm:col-span-2">
                    <span className="text-muted-foreground">Next Scheduled Sync</span>
                    <span className="font-medium text-foreground">In 3 minutes</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSync} disabled={syncing}>
                    <RefreshCw className={`mr-2 h-4 w-4 ${syncing ? "animate-spin" : ""}`} />
                    {syncing ? "Syncing..." : "Trigger Manual Sync Now"}
                  </Button>
                  <Button variant="outline">
                    <Settings className="mr-2 h-4 w-4" />
                    Edit Configuration
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Domain Controllers */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Domain Controllers</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>DC Name</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden sm:table-cell">Last Contact</TableHead>
                    <TableHead>Response Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockDomainControllers.map((dc) => (
                    <TableRow key={dc.name}>
                      <TableCell className="font-mono text-sm text-foreground">{dc.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          Healthy
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{dc.lastContact}</TableCell>
                      <TableCell className="text-sm text-foreground">{dc.responseTime}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Sync Statistics */}
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: "Users Synced", value: "4,982" },
              { label: "New (24h)", value: "+8" },
              { label: "Modified (24h)", value: "2" },
              { label: "Groups Synced", value: "156" },
              { label: "Disabled (Term'd)", value: "12" },
              { label: "Success Rate (7d)", value: "100%" },
              { label: "Avg Sync Time", value: "3.2s" },
              { label: "Data Transferred", value: "234 KB" },
            ].map((stat) => (
              <Card key={stat.label}>
                <CardContent className="p-4">
                  <p className="text-xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Recent Sync Activity */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Recent Sync Activity</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden sm:table-cell">Changes</TableHead>
                    <TableHead>Duration</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockSyncEvents.map((event) => (
                    <TableRow key={event.id}>
                      <TableCell className="text-sm text-foreground">{event.time}</TableCell>
                      <TableCell><Badge variant="secondary">{event.type}</Badge></TableCell>
                      <TableCell>
                        <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20">
                          Success
                        </Badge>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{event.changes}</TableCell>
                      <TableCell className="text-sm text-foreground">{event.duration}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="config" className="mt-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 text-sm">
                {[
                  { label: "Primary Domain", value: "fmg.com" },
                  { label: "LDAP Server", value: "ldap://dc01.fmg.com:389" },
                  { label: "Base DN", value: "DC=fmg,DC=com" },
                  { label: "Sync Interval", value: "5 minutes (Delta) / 24 hours (Full)" },
                  { label: "Connection Security", value: "LDAPS (TLS 1.3)" },
                  { label: "Service Account", value: "svc-rbac-sync@fmg.com" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between rounded-md bg-muted px-4 py-3">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-mono text-foreground">{item.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mapping" className="mt-4">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>AD Attribute</TableHead>
                    <TableHead className="w-10" />
                    <TableHead>RBAC Field</TableHead>
                    <TableHead className="hidden md:table-cell">Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {attributeMappings.map((mapping) => (
                    <TableRow key={mapping.adAttribute}>
                      <TableCell className="font-mono text-sm text-foreground">{mapping.adAttribute}</TableCell>
                      <TableCell><ArrowRight className="h-4 w-4 text-muted-foreground" /></TableCell>
                      <TableCell className="font-mono text-sm text-foreground">{mapping.rbacField}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{mapping.description}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs" className="mt-4">
          <Card>
            <CardContent className="p-6 text-center text-sm text-muted-foreground">
              Sync logs are available in the Audit Log section for the last 7 years.
              <br />
              <Button variant="link" className="mt-2" asChild>
                <a href="/audit">View Audit Log</a>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
