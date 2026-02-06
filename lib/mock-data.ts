import type { User, Role, Permission, AuditEvent, ADGroup, DomainController, SyncEvent } from "./types"

export const mockUsers: User[] = [
  { id: "1", username: "sjohnson", email: "sjohnson@fmg.com", fullName: "Sarah Johnson", department: "Finance", employeeId: "1234", status: "active", roles: ["Finance Analyst", "Employee"], manager: "Mary Williams", lastLogin: "5 min ago", avatar: "SJ", adGroups: ["Finance-Analysts", "All-Employees"] },
  { id: "2", username: "mchen", email: "mchen@fmg.com", fullName: "Mike Chen", department: "Engineering", employeeId: "1235", status: "active", roles: ["Software Engineer", "Tech Lead", "Employee"], manager: "David Park", lastLogin: "12 min ago", avatar: "MC", adGroups: ["Engineering-Developers", "Tech-Leads", "All-Employees"] },
  { id: "3", username: "landerson", email: "landerson@fmg.com", fullName: "Lisa Anderson", department: "Finance", employeeId: "1236", status: "inactive", roles: ["Employee"], manager: "Mary Williams", lastLogin: "92 days ago", avatar: "LA", adGroups: ["All-Employees"] },
  { id: "4", username: "jwilson", email: "jwilson@fmg.com", fullName: "James Wilson", department: "Finance", employeeId: "1237", status: "terminated", roles: [], manager: "Mary Williams", lastLogin: "N/A", avatar: "JW", terminatedDate: "Jan 20, 2026", adGroups: [] },
  { id: "5", username: "mgarcia", email: "mgarcia@fmg.com", fullName: "Maria Garcia", department: "Consulting", employeeId: "1238", status: "temporary", roles: ["Consultant", "Employee"], manager: "Robert Taylor", lastLogin: "1 hour ago", avatar: "MG", contractEnd: "Mar 15, 2026", adGroups: ["Consulting-Team", "All-Employees"] },
  { id: "6", username: "alee", email: "alee@fmg.com", fullName: "Alex Lee", department: "Engineering", employeeId: "1239", status: "active", roles: ["QA Engineer", "Employee"], manager: "David Park", lastLogin: "30 min ago", avatar: "AL", adGroups: ["Engineering-QA", "All-Employees"] },
  { id: "7", username: "rthomas", email: "rthomas@fmg.com", fullName: "Rachel Thomas", department: "HR", employeeId: "1240", status: "active", roles: ["HR Specialist", "Employee"], manager: "Susan Clark", lastLogin: "2 hours ago", avatar: "RT", adGroups: ["HR-Team", "All-Employees"] },
  { id: "8", username: "bkumar", email: "bkumar@fmg.com", fullName: "Raj Kumar", department: "IT", employeeId: "1241", status: "active", roles: ["Super Admin", "IT Admin", "Employee"], manager: "CTO", lastLogin: "1 min ago", avatar: "RK", adGroups: ["IT-Admins", "All-Employees"] },
  { id: "9", username: "jsmith", email: "jsmith@fmg.com", fullName: "John Smith", department: "Sales", employeeId: "1242", status: "active", roles: ["Sales Manager", "Employee"], manager: "VP Sales", lastLogin: "15 min ago", avatar: "JS", adGroups: ["Sales-Team", "Sales-Managers", "All-Employees"] },
  { id: "10", username: "emartinez", email: "emartinez@fmg.com", fullName: "Elena Martinez", department: "Marketing", employeeId: "1243", status: "active", roles: ["Marketing Analyst", "Employee"], manager: "Marketing Director", lastLogin: "45 min ago", avatar: "EM", adGroups: ["Marketing-Team", "All-Employees"] },
  { id: "11", username: "dpark", email: "dpark@fmg.com", fullName: "David Park", department: "Engineering", employeeId: "1244", status: "active", roles: ["Engineering Manager", "Employee"], manager: "VP Engineering", lastLogin: "8 min ago", avatar: "DP", adGroups: ["Engineering-Developers", "Engineering-Managers", "All-Employees"] },
  { id: "12", username: "kwong", email: "kwong@fmg.com", fullName: "Karen Wong", department: "Legal", employeeId: "1245", status: "active", roles: ["Legal Counsel", "Employee"], manager: "General Counsel", lastLogin: "3 hours ago", avatar: "KW", adGroups: ["Legal-Team", "All-Employees"] },
  { id: "13", username: "tbrooks", email: "tbrooks@fmg.com", fullName: "Tom Brooks", department: "Finance", employeeId: "1246", status: "active", roles: ["Senior Finance Analyst", "Employee"], manager: "Finance Director", lastLogin: "20 min ago", avatar: "TB", adGroups: ["Finance-Senior", "Finance-Analysts", "All-Employees"] },
  { id: "14", username: "nwhite", email: "nwhite@fmg.com", fullName: "Nancy White", department: "Operations", employeeId: "1247", status: "active", roles: ["Operations Manager", "Employee"], manager: "COO", lastLogin: "1 hour ago", avatar: "NW", adGroups: ["Operations-Team", "All-Employees"] },
  { id: "15", username: "pjones", email: "pjones@fmg.com", fullName: "Peter Jones", department: "Engineering", employeeId: "1248", status: "active", roles: ["DevOps Engineer", "Employee"], manager: "David Park", lastLogin: "5 min ago", avatar: "PJ", adGroups: ["Engineering-DevOps", "All-Employees"] },
  { id: "16", username: "sclark", email: "sclark@fmg.com", fullName: "Susan Clark", department: "HR", employeeId: "1249", status: "active", roles: ["HR Director", "Employee"], manager: "CEO", lastLogin: "30 min ago", avatar: "SC", adGroups: ["HR-Directors", "HR-Team", "All-Employees"] },
  { id: "17", username: "mwilliams", email: "mwilliams@fmg.com", fullName: "Mary Williams", department: "Finance", employeeId: "1250", status: "active", roles: ["Finance Director", "Employee"], manager: "CFO", lastLogin: "10 min ago", avatar: "MW", adGroups: ["Finance-Directors", "All-Employees"] },
  { id: "18", username: "jdoe", email: "jdoe@fmg.com", fullName: "Jane Doe", department: "Sales", employeeId: "1251", status: "active", roles: ["Sales Rep", "Employee"], manager: "John Smith", lastLogin: "25 min ago", avatar: "JD", adGroups: ["Sales-Team", "All-Employees"] },
  { id: "19", username: "rgreen", email: "rgreen@fmg.com", fullName: "Robert Green", department: "IT", employeeId: "1252", status: "active", roles: ["IT Support", "Employee"], manager: "Raj Kumar", lastLogin: "40 min ago", avatar: "RG", adGroups: ["IT-Support", "All-Employees"] },
  { id: "20", username: "abrown", email: "abrown@fmg.com", fullName: "Amy Brown", department: "Engineering", employeeId: "1253", status: "inactive", roles: ["Employee"], manager: "David Park", lastLogin: "95 days ago", avatar: "AB", adGroups: ["All-Employees"] },
]

export const mockRoles: Role[] = [
  { id: "1", name: "Super Admin", code: "SYS-ADMIN-L4", department: "IT", type: "functional", description: "System-wide access with full administrative privileges across all modules and systems.", usersCount: 3, permissionsCount: 2341, status: "active", owner: "CTO", createdAt: "Jan 1, 2024", lastModified: "Feb 1, 2026" },
  { id: "2", name: "Finance Analyst", code: "FIN-ANALYST-L2", department: "Finance", type: "functional", description: "Financial analysis and reporting role with access to ERP, BI tools, and financial databases. Level 2 analyst role.", usersCount: 45, permissionsCount: 342, status: "active", parentRole: "Employee", childRoles: ["Senior Finance Analyst"], owner: "Finance Director", createdAt: "Jan 15, 2025", lastModified: "Feb 3, 2026" },
  { id: "3", name: "Sales Manager", code: "SALES-MGR-L3", department: "Sales", type: "functional", description: "Sales team management with CRM admin access, pipeline management, and commission approvals.", usersCount: 28, permissionsCount: 456, status: "active", parentRole: "Employee", owner: "VP Sales", createdAt: "Mar 1, 2025", lastModified: "Jan 28, 2026", sodConflicts: 2 },
  { id: "4", name: "Software Engineer", code: "ENG-DEV-L2", department: "Engineering", type: "functional", description: "Development access with code repository, CI/CD pipeline, staging environment, and cloud resource management.", usersCount: 234, permissionsCount: 523, status: "active", parentRole: "Employee", owner: "VP Engineering", createdAt: "Feb 1, 2024", lastModified: "Feb 2, 2026" },
  { id: "5", name: "QA Engineer", code: "ENG-QA-L2", department: "Engineering", type: "functional", description: "Quality assurance access with test environments, bug tracking, and test automation tools.", usersCount: 67, permissionsCount: 289, status: "active", parentRole: "Employee", owner: "QA Director", createdAt: "Feb 1, 2024", lastModified: "Jan 15, 2026" },
  { id: "6", name: "HR Specialist", code: "HR-SPEC-L2", department: "HR", type: "functional", description: "Human resources management with employee records, benefits admin, and recruitment tools.", usersCount: 15, permissionsCount: 198, status: "active", parentRole: "Employee", owner: "HR Director", createdAt: "Jan 1, 2024", lastModified: "Dec 20, 2025" },
  { id: "7", name: "Employee", code: "BASE-EMP-L1", department: "All", type: "organizational", description: "Base role for all employees. Includes email, intranet, time tracking, and basic self-service.", usersCount: 4945, permissionsCount: 89, status: "active", owner: "HR Director", createdAt: "Jan 1, 2024", lastModified: "Jan 1, 2026" },
  { id: "8", name: "Consultant", code: "EXT-CONSULT-L1", department: "Consulting", type: "temporary", description: "External consultant with limited access to project-specific resources and collaboration tools.", usersCount: 18, permissionsCount: 45, status: "active", owner: "Operations Director", createdAt: "Jun 1, 2025", lastModified: "Jan 10, 2026" },
  { id: "9", name: "Department Admin", code: "DEPT-ADMIN-L3", department: "IT", type: "functional", description: "Department-level administrative access for user management, resource allocation, and reporting.", usersCount: 8, permissionsCount: 678, status: "active", parentRole: "Employee", owner: "CTO", createdAt: "Jan 1, 2024", lastModified: "Feb 1, 2026" },
  { id: "10", name: "Senior Finance Analyst", code: "FIN-SR-ANALYST-L3", department: "Finance", type: "functional", description: "Senior financial analyst with approval authority and extended reporting access.", usersCount: 12, permissionsCount: 456, status: "active", parentRole: "Finance Analyst", owner: "Finance Director", createdAt: "Mar 15, 2025", lastModified: "Jan 30, 2026" },
]

export const mockPermissions: Permission[] = [
  // ERP System
  { id: "1", name: "Financial Reports", system: "ERP System", type: "read", resource: "Module", rolesCount: 12, usersCount: 456, dataClassification: "confidential" },
  { id: "2", name: "Journal Entries", system: "ERP System", type: "create", resource: "Module", rolesCount: 8, usersCount: 234, dataClassification: "confidential" },
  { id: "3", name: "Journal Entries", system: "ERP System", type: "approve", resource: "Module", rolesCount: 3, usersCount: 12, dataClassification: "restricted" },
  { id: "4", name: "Budget Management", system: "ERP System", type: "read", resource: "Module", rolesCount: 15, usersCount: 567, dataClassification: "confidential" },
  { id: "5", name: "Vendor Payments", system: "ERP System", type: "create", resource: "Module", rolesCount: 5, usersCount: 45, dataClassification: "restricted" },
  { id: "6", name: "Payroll Data", system: "ERP System", type: "read", resource: "Module", rolesCount: 4, usersCount: 20, dataClassification: "restricted" },
  // CRM System
  { id: "7", name: "Accounts", system: "CRM System", type: "read", resource: "Object", rolesCount: 23, usersCount: 789, dataClassification: "internal" },
  { id: "8", name: "Accounts", system: "CRM System", type: "create", resource: "Object", rolesCount: 12, usersCount: 345, dataClassification: "internal" },
  { id: "9", name: "Opportunities", system: "CRM System", type: "read", resource: "Object", rolesCount: 28, usersCount: 923, dataClassification: "internal" },
  { id: "10", name: "Opportunities", system: "CRM System", type: "create", resource: "Object", rolesCount: 15, usersCount: 456, dataClassification: "internal" },
  { id: "11", name: "Contacts", system: "CRM System", type: "read", resource: "Object", rolesCount: 25, usersCount: 800, dataClassification: "internal" },
  { id: "12", name: "Contacts", system: "CRM System", type: "update", resource: "Object", rolesCount: 18, usersCount: 500, dataClassification: "internal" },
  // HR System
  { id: "13", name: "Employee Records", system: "HR System", type: "read", resource: "Module", rolesCount: 10, usersCount: 150, dataClassification: "confidential" },
  { id: "14", name: "Employee Records", system: "HR System", type: "update", resource: "Module", rolesCount: 5, usersCount: 30, dataClassification: "restricted" },
  { id: "15", name: "Benefits Admin", system: "HR System", type: "read", resource: "Module", rolesCount: 8, usersCount: 100, dataClassification: "confidential" },
  { id: "16", name: "Recruitment", system: "HR System", type: "create", resource: "Module", rolesCount: 6, usersCount: 45, dataClassification: "internal" },
  { id: "17", name: "Time Tracking", system: "HR System", type: "read", resource: "Module", rolesCount: 30, usersCount: 4900, dataClassification: "internal" },
  { id: "18", name: "Leave Requests", system: "HR System", type: "approve", resource: "Module", rolesCount: 12, usersCount: 200, dataClassification: "internal" },
  // Engineering Tools
  { id: "19", name: "Code Repository", system: "Engineering Tools", type: "read", resource: "Service", rolesCount: 8, usersCount: 300, dataClassification: "internal" },
  { id: "20", name: "Code Repository", system: "Engineering Tools", type: "create", resource: "Service", rolesCount: 6, usersCount: 250, dataClassification: "internal" },
  { id: "21", name: "CI/CD Pipeline", system: "Engineering Tools", type: "read", resource: "Service", rolesCount: 7, usersCount: 280, dataClassification: "internal" },
  { id: "22", name: "CI/CD Pipeline", system: "Engineering Tools", type: "update", resource: "Service", rolesCount: 4, usersCount: 50, dataClassification: "confidential" },
  { id: "23", name: "Cloud Resources", system: "Engineering Tools", type: "read", resource: "Service", rolesCount: 5, usersCount: 100, dataClassification: "confidential" },
  { id: "24", name: "Cloud Resources", system: "Engineering Tools", type: "create", resource: "Service", rolesCount: 3, usersCount: 25, dataClassification: "restricted" },
  // Collaboration
  { id: "25", name: "Email", system: "Collaboration", type: "read", resource: "Service", rolesCount: 30, usersCount: 4950, dataClassification: "internal" },
  { id: "26", name: "Intranet", system: "Collaboration", type: "read", resource: "Service", rolesCount: 30, usersCount: 4950, dataClassification: "public" },
  { id: "27", name: "File Sharing", system: "Collaboration", type: "create", resource: "Service", rolesCount: 25, usersCount: 4500, dataClassification: "internal" },
  { id: "28", name: "Video Conferencing", system: "Collaboration", type: "read", resource: "Service", rolesCount: 30, usersCount: 4950, dataClassification: "public" },
  { id: "29", name: "Project Management", system: "Collaboration", type: "create", resource: "Service", rolesCount: 20, usersCount: 3000, dataClassification: "internal" },
  { id: "30", name: "Wiki", system: "Collaboration", type: "update", resource: "Service", rolesCount: 22, usersCount: 3500, dataClassification: "internal" },
]

export const mockAuditEvents: AuditEvent[] = [
  { id: "1", timestamp: "10:30:15 AM", user: "admin", userEmail: "admin@fmg.com", action: "Role Assignment", actionType: "role_assignment", resource: "Finance Analyst", result: "success", details: "Assigned role 'Finance Analyst' to sjohnson@fmg.com via AD Group Mapping", ipAddress: "10.20.30.45", sessionId: "abc-123-xyz" },
  { id: "2", timestamp: "10:29:42 AM", user: "sjohnson", userEmail: "sjohnson@fmg.com", action: "Login Success", actionType: "login", resource: "RBAC Platform", result: "success", details: "User authenticated via AD + MFA", ipAddress: "192.168.1.100", sessionId: "def-456-uvw" },
  { id: "3", timestamp: "10:28:30 AM", user: "System", userEmail: "system@fmg.com", action: "AD Sync Completed", actionType: "ad_sync", resource: "Active Directory", result: "success", details: "Delta sync: 2 users modified | Duration: 3.1s", ipAddress: "10.0.0.1", sessionId: "sys-001" },
  { id: "4", timestamp: "10:25:18 AM", user: "mwilliams", userEmail: "mwilliams@fmg.com", action: "Access Approved", actionType: "approval", resource: "Request #12345", result: "approved", details: "Approved Finance Analyst role request for sjohnson@fmg.com", ipAddress: "10.20.30.50", sessionId: "ghi-789-rst" },
  { id: "5", timestamp: "10:20:33 AM", user: "unknown", userEmail: "badactor@external.com", action: "Login Failed", actionType: "login_failed", resource: "RBAC Platform", result: "failed", details: "Failed login: badactor@external.com | Reason: Invalid credentials (3rd attempt) | Account locked", ipAddress: "203.45.67.89", sessionId: "N/A" },
  { id: "6", timestamp: "10:15:22 AM", user: "rthomas", userEmail: "rthomas@fmg.com", action: "Permission Change", actionType: "permission_change", resource: "HR System", result: "success", details: "Added 'Employee Records (Read)' permission to HR Specialist role", ipAddress: "10.20.30.55", sessionId: "jkl-012-opq" },
  { id: "7", timestamp: "10:10:45 AM", user: "bkumar", userEmail: "bkumar@fmg.com", action: "Role Assignment", actionType: "role_assignment", resource: "IT Admin", result: "success", details: "Self-assigned IT Admin role via emergency access protocol", ipAddress: "10.20.30.60", sessionId: "mno-345-lmn" },
  { id: "8", timestamp: "10:05:30 AM", user: "System", userEmail: "system@fmg.com", action: "AD Sync Completed", actionType: "ad_sync", resource: "Active Directory", result: "success", details: "Full sync: 4,982 users synced | Duration: 45.2s", ipAddress: "10.0.0.1", sessionId: "sys-002" },
  { id: "9", timestamp: "9:58:12 AM", user: "jsmith", userEmail: "jsmith@fmg.com", action: "Access Request", actionType: "access_request", resource: "CRM Admin Role", result: "success", details: "Submitted request for CRM Admin role - pending approval", ipAddress: "10.20.30.65", sessionId: "pqr-678-ijk" },
  { id: "10", timestamp: "9:50:33 AM", user: "emartinez", userEmail: "emartinez@fmg.com", action: "Login Success", actionType: "login", resource: "RBAC Platform", result: "success", details: "User authenticated via AD + MFA", ipAddress: "192.168.1.105", sessionId: "stu-901-fgh" },
  { id: "11", timestamp: "9:45:18 AM", user: "dpark", userEmail: "dpark@fmg.com", action: "Permission Change", actionType: "permission_change", resource: "Engineering Tools", result: "success", details: "Removed 'Cloud Resources (Create)' from QA Engineer role", ipAddress: "10.20.30.70", sessionId: "vwx-234-cde" },
  { id: "12", timestamp: "9:30:00 AM", user: "System", userEmail: "system@fmg.com", action: "AD Sync Completed", actionType: "ad_sync", resource: "Active Directory", result: "success", details: "Delta sync: 0 changes | Duration: 2.8s", ipAddress: "10.0.0.1", sessionId: "sys-003" },
  { id: "13", timestamp: "9:22:45 AM", user: "kwong", userEmail: "kwong@fmg.com", action: "Login Success", actionType: "login", resource: "RBAC Platform", result: "success", details: "User authenticated via AD + MFA", ipAddress: "192.168.1.110", sessionId: "yza-567-bcd" },
  { id: "14", timestamp: "9:15:30 AM", user: "mgarcia", userEmail: "mgarcia@fmg.com", action: "Access Request", actionType: "access_request", resource: "Project Alpha Access", result: "success", details: "Submitted temporary access request for Project Alpha resources", ipAddress: "10.20.30.75", sessionId: "bcd-890-efg" },
  { id: "15", timestamp: "9:00:00 AM", user: "System", userEmail: "system@fmg.com", action: "Scheduled Report", actionType: "ad_sync", resource: "Daily Audit Summary", result: "success", details: "Daily audit report generated and sent to security-team@fmg.com", ipAddress: "10.0.0.1", sessionId: "sys-004" },
]

export const mockADGroups: ADGroup[] = [
  { id: "1", name: "Finance-Analysts", dn: "CN=Finance-Analysts,OU=Finance,DC=fmg,DC=com", mappedRole: "Finance Analyst", usersCount: 45, status: "active", createdAt: "Jan 2025", lastSync: "2 min ago" },
  { id: "2", name: "Sales-Team", dn: "CN=Sales-Team,OU=Sales,DC=fmg,DC=com", mappedRole: "Sales Rep", usersCount: 89, status: "active", createdAt: "Feb 2025", lastSync: "2 min ago" },
  { id: "3", name: "Engineering-Developers", dn: "CN=Engineering-Developers,OU=Engineering,DC=fmg,DC=com", mappedRole: "Software Engineer", usersCount: 234, status: "active", createdAt: "Jan 2024", lastSync: "2 min ago" },
  { id: "4", name: "IT-Admins", dn: "CN=IT-Admins,OU=IT,DC=fmg,DC=com", mappedRole: "Department Admin", usersCount: 8, status: "active", createdAt: "Jan 2024", lastSync: "2 min ago", nested: true, nestedCount: 2 },
  { id: "5", name: "All-Employees", dn: "CN=All-Employees,OU=Global,DC=fmg,DC=com", mappedRole: "Employee", usersCount: 4945, status: "active", createdAt: "Jan 2024", lastSync: "2 min ago", description: "Base role auto-assigned to all users" },
  { id: "6", name: "HR-Team", dn: "CN=HR-Team,OU=HR,DC=fmg,DC=com", mappedRole: "HR Specialist", usersCount: 15, status: "active", createdAt: "Jan 2024", lastSync: "3 min ago" },
  { id: "7", name: "Engineering-QA", dn: "CN=Engineering-QA,OU=Engineering,DC=fmg,DC=com", mappedRole: "QA Engineer", usersCount: 67, status: "active", createdAt: "Feb 2024", lastSync: "2 min ago" },
  { id: "8", name: "Marketing-Team", dn: "CN=Marketing-Team,OU=Marketing,DC=fmg,DC=com", mappedRole: "Marketing Analyst", usersCount: 32, status: "active", createdAt: "Mar 2025", lastSync: "3 min ago" },
]

export const mockDomainControllers: DomainController[] = [
  { name: "DC01.fmg.com", status: "healthy", lastContact: "2 min ago", responseTime: "12ms" },
  { name: "DC02.fmg.com", status: "healthy", lastContact: "2 min ago", responseTime: "15ms" },
  { name: "DC03.fmg.com", status: "healthy", lastContact: "3 min ago", responseTime: "18ms" },
]

export const mockSyncEvents: SyncEvent[] = [
  { id: "1", time: "10:28 AM", type: "Delta Sync", status: "success", changes: "2 users modified", duration: "3.1s" },
  { id: "2", time: "10:23 AM", type: "Delta Sync", status: "success", changes: "0 changes", duration: "2.8s" },
  { id: "3", time: "10:18 AM", type: "Delta Sync", status: "success", changes: "1 user created", duration: "3.5s" },
  { id: "4", time: "10:13 AM", type: "Delta Sync", status: "success", changes: "0 changes", duration: "2.6s" },
  { id: "5", time: "2:00 AM", type: "Full Sync", status: "success", changes: "4,982 users synced", duration: "45.2s" },
]

export const attributeMappings = [
  { adAttribute: "sAMAccountName", rbacField: "username", description: "Login username" },
  { adAttribute: "userPrincipalName", rbacField: "email", description: "Email address" },
  { adAttribute: "displayName", rbacField: "full_name", description: "Display name" },
  { adAttribute: "employeeID", rbacField: "employee_id", description: "Employee identifier" },
  { adAttribute: "department", rbacField: "department", description: "Department name" },
  { adAttribute: "memberOf", rbacField: "ad_groups", description: "Group memberships (parsed for role mapping)" },
  { adAttribute: "title", rbacField: "job_title", description: "Job title" },
  { adAttribute: "manager", rbacField: "manager_dn", description: "Manager reference" },
  { adAttribute: "whenCreated", rbacField: "created_at", description: "Account creation date" },
  { adAttribute: "lastLogonTimestamp", rbacField: "last_login", description: "Last login timestamp" },
  { adAttribute: "userAccountControl", rbacField: "status", description: "Account status flags" },
  { adAttribute: "telephoneNumber", rbacField: "phone", description: "Phone number" },
  { adAttribute: "physicalDeliveryOfficeName", rbacField: "office_location", description: "Office location" },
  { adAttribute: "company", rbacField: "company", description: "Company name" },
  { adAttribute: "accountExpires", rbacField: "contract_end", description: "Account expiration date" },
]
