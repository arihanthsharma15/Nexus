import type { ReactNode } from 'react'
import { LoaderCircle, Search, X } from 'lucide-react'

export function PageTitle({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
    <div><h1 className="font-[Manrope] text-2xl font-extrabold tracking-tight text-slate-900">{title}</h1>
      {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}</div>{action}
  </div>
}
export function Loading() { return <div className="flex min-h-48 items-center justify-center text-blue-600"><LoaderCircle className="animate-spin" size={28}/></div> }
export function Empty({ title, text }: { title: string; text: string }) {
  return <div className="py-16 text-center"><div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"><Search size={21}/></div><p className="font-semibold text-slate-700">{title}</p><p className="mt-1 text-sm text-slate-400">{text}</p></div>
}
export function Alert({ children, onClose }: { children: ReactNode; onClose?: () => void }) {
  return <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">{children}{onClose && <button onClick={onClose}><X size={16}/></button>}</div>
}
export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={onClose}>
    <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl" onMouseDown={e => e.stopPropagation()}>
      <div className="mb-5 flex items-center justify-between"><h2 className="font-[Manrope] text-lg font-extrabold">{title}</h2><button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18}/></button></div>{children}
    </div>
  </div>
}
export function StatusBadge({ value }: { value?: string }) {
  const key = (value || 'OPEN').toUpperCase()
  const style = key.includes('RESOLVED') || key.includes('CLOSED') ? 'bg-emerald-50 text-emerald-700' : key.includes('PROGRESS') ? 'bg-violet-50 text-violet-700' : 'bg-blue-50 text-blue-700'
  return <span className={`badge ${style}`}>{key.replaceAll('_', ' ')}</span>
}
export function PriorityBadge({ value }: { value?: string }) {
  const key = (value || 'MEDIUM').toUpperCase()
  const style = key === 'URGENT' || key === 'HIGH' ? 'bg-rose-50 text-rose-700' : key === 'LOW' ? 'bg-slate-100 text-slate-600' : 'bg-amber-50 text-amber-700'
  return <span className={`badge ${style}`}>{key}</span>
}
