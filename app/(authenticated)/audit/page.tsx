"use client"

import React from "react"

import { useState } from "react"
import {
  Search,
  ChevronDown,
  ChevronRight,
  Download,
  Calendar,
  RefreshCw,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  LogIn,
  Shield,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { mockAuditEvents } from "@/lib/mock-data"
import type { AuditEvent } from "@/lib/types"
import { cn } from "@/lib/utils"

const actionIcons: Record<string, React.ElementType> = {
  login: LogIn,
  role_assignment: RefreshCw,
  permission_change: Shield,
  ad_sync: RefreshCw,
  access_request: Shield,
  login_failed: XCircle,
  approval: CheckCircle2,
}

const resultConfig = {
  success: { label: "Success", className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
  failed: { label: "Failed", className: "bg-destructive/10 text-destructive border-destructive/20" },
  approved: { label: "Approved", className: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20" },
  denied: { label: "Denied", className: "bg-destructive/10 text-destructive border-destructive/20" },
}

export default function AuditPage() {
  const [search, setSearch] = useState("")
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [detailEvent, setDetailEvent] = useState<AuditEvent | null>(null)

  const filteredEvents = mockAuditEvents.filter(
    (e) =>
      e.action.toLowerCase().includes(search.toLowerCase()) ||
      e.userEmail.toLowerCase().includes(search.toLowerCase()) ||
      e.resource.toLowerCase().includes(search.toLowerCase()) ||
      e.details.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Audit Log</h1>
        <p className="mt-1 text-sm text-muted-foreground">Track all system activities and changes</p>
      </div>

      {/* Search */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search audit logs..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Button variant="outline">Advanced</Button>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {["Time Range: Last 24 Hours", "Event Type: All Events", "User: All Users", "Resource: All Resources"].map((chip) => (
          <Badge key={chip} variant="secondary" className="cursor-pointer">
            {chip}
          </Badge>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        {[
          { label: "Total Events", value: "12.4M", color: "text-foreground" },
          { label: "Unique Users", value: "4,982", color: "text-blue-600" },
          { label: "Failed Logins (24h)", value: "23", color: "text-destructive" },
          { label: "Warnings (24h)", value: "156", color: "text-amber-600" },
          { label: "Success Rate", value: "99.9%", color: "text-emerald-600" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-3 w-3" />
                Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Export as CSV</DropdownMenuItem>
              <DropdownMenuItem>Export as JSON</DropdownMenuItem>
              <DropdownMenuItem>Export as PDF</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Calendar className="mr-2 h-3 w-3" />
                Schedule Report
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>Daily</DropdownMenuItem>
              <DropdownMenuItem>Weekly</DropdownMenuItem>
              <DropdownMenuItem>Monthly</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <p className="text-xs text-muted-foreground">Retention: 7 years</p>
      </div>

      {/* Audit Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-8" />
                <TableHead>Time</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Action</TableHead>
                <TableHead className="hidden md:table-cell">Resource</TableHead>
                <TableHead>Result</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEvents.map((event) => {
                const ActionIcon = actionIcons[event.actionType] || Shield
                const result = resultConfig[event.result]
                const isExpanded = expandedId === event.id
                const isFailed = event.result === "failed"

                return (
                  <React.Fragment key={event.id}>
                    <TableRow
                      className={cn("cursor-pointer", isFailed && "bg-destructive/5")}
                      onClick={() => setExpandedId(isExpanded ? null : event.id)}
                    >
                      <TableCell className="px-2">
                        {isExpanded ? (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-foreground whitespace-nowrap">{event.timestamp}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback className="bg-primary/10 text-primary text-[10px]">
                              {event.user.substring(0, 2).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm text-foreground">{event.userEmail}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <ActionIcon className="h-3.5 w-3.5 text-muted-foreground" />
                          <span className="text-sm text-foreground">{event.action}</span>
                        </div>
                      </TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{event.resource}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={result.className}>{result.label}</Badge>
                      </TableCell>
                    </TableRow>
                    {isExpanded && (
                      <TableRow key={`${event.id}-detail`}>
                        <TableCell colSpan={6} className="bg-muted/50 p-4">
                          <div className="flex flex-col gap-2">
                            <p className="text-sm text-foreground">{event.details}</p>
                            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                              <span>IP: {event.ipAddress}</span>
                              <span>Session: {event.sessionId}</span>
                            </div>
                            {isFailed && (
                              <div className="flex items-center gap-2 mt-1">
                                <AlertTriangle className="h-3 w-3 text-amber-500" />
                                <span className="text-xs text-amber-600">
                                  IP: {event.ipAddress} (Flagged: Suspicious) | Account locked
                                </span>
                              </div>
                            )}
                            <Button variant="link" size="sm" className="h-auto w-fit p-0 text-xs" onClick={(e) => { e.stopPropagation(); setDetailEvent(event) }}>
                              View Full Details
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                )
              })}
            </TableBody>
          </Table>
        </div>
        <div className="border-t border-border px-4 py-3">
          <p className="text-sm text-muted-foreground">Showing 1-{filteredEvents.length} of 1,234 events (last 24h)</p>
        </div>
      </Card>

      {/* Event Details Sheet */}
      <Sheet open={!!detailEvent} onOpenChange={() => setDetailEvent(null)}>
        <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
          {detailEvent && (
            <>
              <SheetHeader>
                <SheetTitle>Event Details</SheetTitle>
              </SheetHeader>
              <div className="mt-6 flex flex-col gap-4">
                <Card>
                  <CardContent className="grid grid-cols-2 gap-3 p-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Event ID</p>
                      <p className="font-mono text-foreground">EVT-{detailEvent.id.padStart(6, "0")}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Timestamp</p>
                      <p className="text-foreground">{detailEvent.timestamp}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 flex flex-col gap-2 text-sm">
                    <p className="font-medium text-foreground">Actor</p>
                    <div className="grid grid-cols-2 gap-2 text-muted-foreground">
                      <span>User: {detailEvent.userEmail}</span>
                      <span>IP: {detailEvent.ipAddress}</span>
                      <span>Session: {detailEvent.sessionId}</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 flex flex-col gap-2 text-sm">
                    <p className="font-medium text-foreground">Action</p>
                    <p className="text-muted-foreground">{detailEvent.action}</p>
                    <p className="font-medium text-foreground">Resource</p>
                    <p className="text-muted-foreground">{detailEvent.resource}</p>
                    <p className="font-medium text-foreground">Details</p>
                    <p className="text-muted-foreground">{detailEvent.details}</p>
                    <p className="font-medium text-foreground">Result</p>
                    <Badge variant="outline" className={resultConfig[detailEvent.result].className}>
                      {resultConfig[detailEvent.result].label}
                    </Badge>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4 flex flex-col gap-2 text-sm">
                    <p className="font-medium text-foreground">Compliance</p>
                    <p className="text-muted-foreground">Retention: 7 years</p>
                    <p className="text-muted-foreground">Regulations: SOX, GDPR</p>
                  </CardContent>
                </Card>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Export Event</Button>
                  <Button variant="outline" size="sm">Print</Button>
                  <Button size="sm">Investigate</Button>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  )
}
