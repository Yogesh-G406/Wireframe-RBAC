"use client"

import {
  Users,
  Shield,
  Key,
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Plus,
  FileText,
  Download,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"

const kpiCards = [
  { label: "Users", value: "4,982", change: "+8 today", icon: Users, color: "bg-blue-500/10 text-blue-600" },
  { label: "Roles", value: "156", change: "12 new", icon: Shield, color: "bg-purple-500/10 text-purple-600" },
  { label: "Perms", value: "2,341", change: "45 new", icon: Key, color: "bg-amber-500/10 text-amber-600" },
  { label: "Pending Approvals", value: "12", change: "", icon: Clock, color: "bg-muted text-muted-foreground" },
]

const healthServices = [
  { name: "Active Directory Sync", status: "green" as const, detail: "Last: 2 min ago | Next: 3 min" },
  { name: "Authentication Service", status: "green" as const, detail: "99.98% uptime | 1,234 req/min" },
  { name: "User Provisioning", status: "yellow" as const, detail: "2 queued" },
  { name: "Audit Logging", status: "green" as const, detail: "All systems OK | 45 GB stored" },
]

const recentActivity = [
  { color: "bg-emerald-500", text: "User created - Sarah Johnson", time: "2 minutes ago" },
  { color: "bg-blue-500", text: "Role assignment - Mike Chen \u2192 QA", time: "5 minutes ago" },
  { color: "bg-amber-500", text: "SoD violation resolved - Alex Lee", time: "12 minutes ago" },
  { color: "bg-purple-500", text: "Permission updated - ERP Journal", time: "18 minutes ago" },
]

const pendingApprovals = [
  { user: "Sarah Johnson", avatar: "SJ", request: "Finance Analyst", manager: "Mary Jones" },
  { user: "Tom Brooks", avatar: "TB", request: "Senior Finance Analyst", manager: "Mary Williams" },
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">RBAC Platform Overview</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon
          return (
            <Card key={kpi.label}>
              <CardContent className="flex items-center gap-4 p-4">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg ${kpi.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{kpi.value}</p>
                  <p className="text-sm text-muted-foreground">{kpi.label}</p>
                  {kpi.change && <p className="text-xs text-muted-foreground">{kpi.change}</p>}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* System Health */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">System Health</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {healthServices.map((service) => (
              <div key={service.name} className="flex items-center justify-between rounded-md border border-border px-3 py-2">
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      service.status === "green" ? "bg-emerald-500" : service.status === "yellow" ? "bg-amber-500" : "bg-destructive"
                    }`}
                  />
                  <span className="text-sm font-medium text-foreground">{service.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground">{service.detail}</span>
                  <Button variant="link" size="sm" className="h-auto p-0 text-xs">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Two Column Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left Column */}
        <div className="flex flex-col gap-6">
          {/* Pending Approvals */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Pending Approvals (12)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4">
                {pendingApprovals.map((item) => (
                  <div key={item.user} className="flex flex-col gap-2 rounded-lg border border-border p-3">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-blue-500/10 text-blue-600 text-xs">
                          {item.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.user}</p>
                        <p className="text-xs text-muted-foreground">
                          Requests: {item.request} | Manager: {item.manager}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="h-7 bg-emerald-600 text-white hover:bg-emerald-700">
                        <CheckCircle2 className="mr-1 h-3 w-3" />
                        Approve
                      </Button>
                      <Button size="sm" variant="destructive" className="h-7">
                        <XCircle className="mr-1 h-3 w-3" />
                        Deny
                      </Button>
                      <Button size="sm" variant="outline" className="h-7 bg-transparent">
                        View
                      </Button>
                    </div>
                  </div>
                ))}
                <Link
                  href="/ad-groups"
                  className="text-center text-sm text-primary hover:underline"
                >
                  View All 12 Requests
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Alerts */}
          <Card className="border-amber-500/30">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <AlertTriangle className="h-4 w-4 text-amber-500" />
                Alerts & Notifications
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between rounded-md bg-destructive/10 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-destructive" />
                    <span className="text-sm font-medium text-foreground">2 SoD Violations Detected</span>
                  </div>
                  <Button variant="link" size="sm" className="h-auto p-0 text-xs">
                    View Details
                  </Button>
                </div>
                <div className="flex items-center justify-between rounded-md bg-amber-500/10 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-amber-500" />
                    <span className="text-sm font-medium text-foreground">5 Dormant Accounts (90d)</span>
                  </div>
                  <Button variant="link" size="sm" className="h-auto p-0 text-xs">
                    Review List
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-6">
          {/* Recent Activity */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-3">
                {recentActivity.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="relative mt-1.5">
                      <span className={`block h-2.5 w-2.5 rounded-full ${item.color}`} />
                      {i < recentActivity.length - 1 && (
                        <span className="absolute left-1/2 top-3 h-6 w-px -translate-x-1/2 bg-border" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm text-foreground">{item.text}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                ))}
                <Link href="/audit" className="text-center text-sm text-primary hover:underline">
                  View All Activity
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-2">
                <Button variant="outline" className="justify-start bg-transparent" asChild>
                  <Link href="/roles?action=create">
                    <Plus className="mr-2 h-4 w-4" />
                    Create Role
                  </Link>
                </Button>
                <Button variant="outline" className="justify-start bg-transparent" asChild>
                  <Link href="/users">
                    <Users className="mr-2 h-4 w-4" />
                    Add User
                  </Link>
                </Button>
                <Button variant="outline" className="justify-start bg-transparent" asChild>
                  <Link href="/assignments">
                    <Key className="mr-2 h-4 w-4" />
                    Assign Permission
                  </Link>
                </Button>
                <Button variant="outline" className="justify-start bg-transparent" asChild>
                  <Link href="/ad-groups">
                    <FileText className="mr-2 h-4 w-4" />
                    View Requests
                  </Link>
                </Button>
                <Button variant="outline" className="justify-start bg-transparent" asChild>
                  <Link href="/audit">
                    <Download className="mr-2 h-4 w-4" />
                    Export Audit Log
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
