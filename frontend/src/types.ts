export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED'
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
export type UserRole = 'CUSTOMER' | 'SUPPORT_AGENT' | 'ADMIN'

export interface Ticket {
  id: number
  title: string
  description: string
  status: TicketStatus
  priority: TicketPriority
  createdAt?: string
  [key: string]: unknown
}
export interface AppUser {
  id: number
  fullName: string
  email: string
  role: UserRole | string
  createdAt?: string
  [key: string]: unknown
}
export interface TicketComment {
  id: number
  content?: string
  comment?: string
  message?: string
  text?: string
  createdAt?: string
  userName?: string
  authorName?: string
  [key: string]: unknown
}
export interface LoginResult {
  accessToken: string
  tokenType: string
  expiresIn: number
}
