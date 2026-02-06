"use client"

import { Menu, Search, Bell } from "lucide-react"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/lib/auth-context"

const routeNames: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/users": "User Directory",
  "/roles": "Roles Management",
  "/permissions": "Permissions Catalog",
  "/assignments": "Role Assignments",
  "/ad-integration": "Active Directory Integration",
  "/ad-groups": "AD Group Mapping",
  "/audit": "Audit Log",
  "/reports": "Reports",
  "/settings": "Settings",
}

interface AppHeaderProps {
  onMenuClick: () => void
  onSearchClick: () => void
}

export function AppHeader({ onMenuClick, onSearchClick }: AppHeaderProps) {
  const pathname = usePathname()
  const { user } = useAuth()
  const currentRoute = routeNames[pathname ?? ""] ?? "Dashboard"

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center gap-4 border-b border-border bg-card px-4 lg:px-6">
      <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenuClick}>
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle menu</span>
      </Button>

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">Home</span>
        <span className="text-muted-foreground">/</span>
        <span className="font-medium text-foreground">{currentRoute}</span>
      </div>

      <div className="flex-1" />

      {/* AD Sync Status */}
      <div className="hidden items-center gap-1.5 md:flex">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span className="text-xs text-muted-foreground">AD Synced 2 min ago</span>
      </div>

      {/* Actions */}
      <Button variant="ghost" size="icon" onClick={onSearchClick} aria-label="Search">
        <Search className="h-4 w-4" />
      </Button>

      <Button variant="ghost" size="icon" className="relative" aria-label="Notifications">
        <Bell className="h-4 w-4" />
        <Badge className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive p-0 text-[10px] text-destructive-foreground">
          3
        </Badge>
      </Button>

      <Avatar className="h-8 w-8 cursor-pointer">
        <AvatarFallback className="bg-primary text-primary-foreground text-xs">
          {user?.avatar ?? "U"}
        </AvatarFallback>
      </Avatar>
    </header>
  )
}
