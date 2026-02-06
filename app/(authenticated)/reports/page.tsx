"use client"

import { Download, FileText, BarChart3, PieChart, Shield, Users, Key, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const reports = [
  {
    title: "User Access Summary",
    description: "Complete overview of all user access rights and role assignments",
    icon: Users,
    frequency: "Weekly",
    lastGenerated: "Feb 3, 2026",
    color: "bg-blue-500/10 text-blue-600",
  },
  {
    title: "Role Assignment Report",
    description: "Detailed report on role-user mappings and assignment methods",
    icon: Shield,
    frequency: "Monthly",
    lastGenerated: "Jan 31, 2026",
    color: "bg-purple-500/10 text-purple-600",
  },
  {
    title: "Permission Usage Report",
    description: "Permission utilization rates, unused permissions, and access patterns",
    icon: Key,
    frequency: "Monthly",
    lastGenerated: "Jan 31, 2026",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    title: "SoD Violation Report",
    description: "Current and historical segregation of duties violations",
    icon: FileText,
    frequency: "Weekly",
    lastGenerated: "Feb 3, 2026",
    color: "bg-destructive/10 text-destructive",
  },
  {
    title: "Audit Trail Summary",
    description: "Summary of all system activities grouped by category",
    icon: BarChart3,
    frequency: "Daily",
    lastGenerated: "Feb 6, 2026",
    color: "bg-muted text-muted-foreground",
  },
  {
    title: "Compliance Report",
    description: "SOX and GDPR compliance status with remediation recommendations",
    icon: PieChart,
    frequency: "Quarterly",
    lastGenerated: "Jan 1, 2026",
    color: "bg-emerald-500/10 text-emerald-600",
  },
]

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Reports</h1>
        <p className="mt-1 text-sm text-muted-foreground">Generate and download compliance and access reports</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reports.map((report) => {
          const Icon = report.icon
          return (
            <Card key={report.title} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${report.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-sm">{report.title}</CardTitle>
                    <div className="mt-1 flex items-center gap-2">
                      <Badge variant="secondary" className="text-[10px]">
                        <Calendar className="mr-1 h-2.5 w-2.5" />
                        {report.frequency}
                      </Badge>
                    </div>
                  </div>
                </div>
                <CardDescription className="text-xs">{report.description}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto flex items-center justify-between">
                <p className="text-xs text-muted-foreground">Last: {report.lastGenerated}</p>
                <Button size="sm" variant="outline">
                  <Download className="mr-1 h-3 w-3" />
                  Download
                </Button>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
