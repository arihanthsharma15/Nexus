import { api } from './client.ts'
import type { AppUser, LoginResult, Ticket, TicketComment } from '../types.ts'

function unwrapList<T>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[]
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>
    if (Array.isArray(obj.content)) return obj.content as T[]
    if (Array.isArray(obj.data)) return obj.data as T[]
    if (Array.isArray(obj.items)) return obj.items as T[]
  }
  return []
}

export const authApi = {
  login: async (email: string, password: string) =>
    (await api.post<LoginResult>('/api/auth/login', { email, password })).data,
  register: async (payload: { fullName: string; email: string; password: string }) =>
    (await api.post('/api/users', payload)).data,
}

export const ticketsApi = {
  list: async () => unwrapList<Ticket>((await api.get('/api/tickets')).data),
  get: async (id: number | string) => (await api.get<Ticket>(`/api/tickets/${id}`)).data,
  create: async (payload: { title: string; description: string; priority: string }) =>
    (await api.post<Ticket>('/api/tickets', payload)).data,
  update: async (id: number | string, payload: Partial<Ticket>) =>
    (await api.put<Ticket>(`/api/tickets/${id}`, payload)).data,
  remove: async (id: number | string) => api.delete(`/api/tickets/${id}`),
  comments: async (id: number | string) =>
    unwrapList<TicketComment>((await api.get(`/api/tickets/${id}/comments`)).data),
  addComment: async (id: number | string, content: string) =>
    (await api.post(`/api/tickets/${id}/comments`, { content })).data,
}

export const usersApi = {
  list: async () => unwrapList<AppUser>((await api.get('/api/users')).data),
  get: async (id: number | string) => (await api.get<AppUser>(`/api/users/${id}`)).data,
  update: async (id: number | string, payload: { fullName: string; email: string }) =>
    (await api.put<AppUser>(`/api/users/${id}`, payload)).data,
  remove: async (id: number | string) => api.delete(`/api/users/${id}`),
}
