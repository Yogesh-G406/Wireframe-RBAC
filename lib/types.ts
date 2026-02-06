export interface User {
  id: string
  username: string
  email: string
  fullName: string
  department: string
  employeeId: string
  status: "active" | "inactive" | "terminated" | "temporary"
  roles: string[]
  manager: string
  lastLogin: string
  avatar: string
  contractEnd?: string
  terminatedDate?: string
  adGroups: string[]
}

export interface Role {
  id: string
  name: string
  code: string
  department: string
  type: "functional" | "organizational" | "temporary"
  description: string
  usersCount: number
  permissionsCount: number
  status: "active" | "inactive"
  parentRole?: string
  childRoles?: string[]
  owner: string
  createdAt: string
  lastModified: string
  sodConflicts?: number
}

export interface Permission {
  id: string
  name: string
  system: string
  type: "read" | "create" | "update" | "delete" | "approve" | "export"
  resource: string
  rolesCount: number
  usersCount: number
  dataClassification: "public" | "internal" | "confidential" | "restricted"
}

export interface AuditEvent {
  id: string
  timestamp: string
  user: string
  userEmail: string
  action: string
  actionType: "login" | "role_assignment" | "permission_change" | "ad_sync" | "access_request" | "login_failed" | "approval"
  resource: string
  result: "success" | "failed" | "approved" | "denied"
  details: string
  ipAddress: string
  sessionId: string
}

export interface ADGroup {
  id: string
  name: string
  dn: string
  mappedRole: string
  usersCount: number
  status: "active" | "inactive"
  createdAt: string
  lastSync: string
  nested?: boolean
  nestedCount?: number
  description?: string
}

export interface DomainController {
  name: string
  status: "healthy" | "degraded" | "down"
  lastContact: string
  responseTime: string
}

export interface SyncEvent {
  id: string
  time: string
  type: "Full Sync" | "Delta Sync"
  status: "success" | "failed" | "in_progress"
  changes: string
  duration: string
}

export interface NavItem {
  label: string
  href: string
  icon: string
}
