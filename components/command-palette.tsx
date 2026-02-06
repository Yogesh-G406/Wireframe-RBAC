"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import {
  BarChart3,
  Users,
  Shield,
  Key,
  RefreshCw,
  Building2,
  ScrollText,
  Settings,
  Plus,
  Search,
} from "lucide-react"

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [open, onOpenChange])

  const runCommand = (command: () => void) => {
    onOpenChange(false)
    command()
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search users, roles, permissions..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={() => runCommand(() => router.push("/roles?action=create"))}>
            <Plus className="mr-2 h-4 w-4" />
            Create Role
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/users"))}>
            <Users className="mr-2 h-4 w-4" />
            Add User
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/assignments"))}>
            <Key className="mr-2 h-4 w-4" />
            Assign Permission
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Pages">
          <CommandItem onSelect={() => runCommand(() => router.push("/dashboard"))}>
            <BarChart3 className="mr-2 h-4 w-4" />
            Dashboard
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/users"))}>
            <Users className="mr-2 h-4 w-4" />
            Users
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/roles"))}>
            <Shield className="mr-2 h-4 w-4" />
            Roles
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/permissions"))}>
            <Key className="mr-2 h-4 w-4" />
            Permissions
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/assignments"))}>
            <RefreshCw className="mr-2 h-4 w-4" />
            Role Assignments
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/ad-integration"))}>
            <Building2 className="mr-2 h-4 w-4" />
            Active Directory
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/audit"))}>
            <ScrollText className="mr-2 h-4 w-4" />
            Audit Log
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/settings"))}>
            <Settings className="mr-2 h-4 w-4" />
            Settings
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Recent Searches">
          <CommandItem>
            <Search className="mr-2 h-4 w-4" />
            Sarah Johnson - Finance
          </CommandItem>
          <CommandItem>
            <Search className="mr-2 h-4 w-4" />
            Finance Analyst role
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
