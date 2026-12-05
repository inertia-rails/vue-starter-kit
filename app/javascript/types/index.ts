import type { LucideIcon } from "lucide-vue-next"

export interface Auth {
  user: User
  session: Pick<Session, "id">
}

export interface BreadcrumbItem {
  title: string
  href: string
}

export interface NavItem {
  title: string
  href: string
  icon?: LucideIcon
  isActive?: boolean
}

export interface FlashData {
  alert?: string
  notice?: string
}

export interface SharedProps {
  auth: Auth
}

export interface User {
  id: number
  name: string
  email: string
  avatar?: string
  verified: boolean
  created_at: string
  updated_at: string
}

export type BreadcrumbItemType = BreadcrumbItem

export interface Session {
  id: number
  user_agent: string
  ip_address: string
  created_at: string
}

// Props of each page, named after the controller action that renders it

export interface SettingsSessionsIndex {
  sessions: Session[]
}

export interface IdentityPasswordResetsEdit {
  sid: string
  email: string
}
