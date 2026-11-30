import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Activity, Bell, ChevronDown, CircleHelp, LayoutDashboard, LogOut, Menu, Settings, Ticket, Users, X, Zap } from 'lucide-react'
import { useAuth } from '../auth/AuthContext.tsx'

const nav = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/tickets', label: 'Tickets', icon: Ticket },
  { to: '/users', label: 'Users', icon: Users },
]
export default function Shell() {
  const [open, setOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const page = nav.find(n => n.to === location.pathname)?.label || (location.pathname.startsWith('/tickets/') ? 'Ticket details' : 'Workspace')
  const initials = (user?.fullName || user?.email || 'NX').split(/[ @]/).filter(Boolean).slice(0,2).map(s => s[0].toUpperCase()).join('')
  const close = () => setOpen(false)

  return <div className="min-h-screen bg-[#f6f8fb]">
    {open && <div className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" onClick={close}/>}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-[258px] flex-col border-r border-slate-200/80 bg-white transition-transform duration-200 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex h-[82px] items-center justify-between border-b border-slate-100 px-6">
        <button onClick={() => navigate('/')} className="text-left"><div className="flex items-center gap-2"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200"><Zap size={19} fill="currentColor"/></div><span className="font-[Manrope] text-[21px] font-extrabold tracking-tight text-slate-900">NEXUS<span className="text-blue-600">.</span></span></div><p className="ml-11 -mt-1 text-[9px] font-semibold uppercase tracking-[.17em] text-slate-400">Support workspace</p></button>
        <button onClick={close} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 lg:hidden"><X size={18}/></button>
      </div>
      <div className="px-4 pt-7"><p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">Workspace</p>
        <nav className="space-y-1">{nav.map(item => <NavLink key={item.to} to={item.to} end={item.end} onClick={close} className={({isActive}) => `flex items-center gap-3 rounded-xl px-3.5 py-3 text-[13px] font-semibold transition ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}><item.icon size={18}/>{item.label}{item.label === 'Tickets' && <span className="ml-auto rounded-md bg-slate-100 px-2 py-0.5 text-[10px] text-slate-500">Live</span>}</NavLink>)}</nav>
      </div>
      <div className="mx-5 mt-8 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-indigo-50 p-4"><div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm"><Activity size={16}/></div><p className="text-xs font-bold text-slate-800">Support operations</p><p className="mt-1 text-[11px] leading-relaxed text-slate-500">Keep every conversation moving and every customer heard.</p></div>
      <div className="mt-auto border-t border-slate-100 p-4">
        <button className="mb-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-500 hover:bg-slate-50"><CircleHelp size={17}/>Help & support</button>
        <button className="mb-4 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium text-slate-500 hover:bg-slate-50"><Settings size={17}/>Settings</button>
        <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">{initials}</div><div className="min-w-0 flex-1"><p className="truncate text-xs font-bold text-slate-800">{user?.fullName || 'NEXUS user'}</p><p className="truncate text-[10px] text-slate-400">{user?.role || user?.email || 'Workspace member'}</p></div><button title="Sign out" onClick={() => {logout(); navigate('/login')}} className="rounded-lg p-2 text-slate-400 hover:bg-white hover:text-rose-600"><LogOut size={16}/></button></div>
      </div>
    </aside>
    <main className="min-h-screen lg:ml-[258px]">
      <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/90 px-5 backdrop-blur-xl md:px-8">
        <div className="flex items-center gap-3"><button onClick={() => setOpen(true)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"><Menu size={20}/></button><div><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-slate-400">NEXUS / Workspace</p><h2 className="mt-0.5 text-sm font-bold text-slate-800">{page}</h2></div></div>
        <div className="flex items-center gap-2"><div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 sm:flex"><span className="text-xs text-slate-400">⌘</span><span className="text-xs text-slate-400">Search workspace</span></div><button className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"><Bell size={17}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-blue-600 ring-2 ring-white"/></button><div className="relative"><button onClick={() => setProfileOpen(!profileOpen)} className="ml-1 flex items-center gap-2 rounded-xl p-1.5 hover:bg-slate-50"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white">{initials}</div><ChevronDown size={14} className="text-slate-400"/></button>{profileOpen && <div className="absolute right-0 top-12 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-xl"><p className="truncate px-3 py-2 text-xs text-slate-500">{user?.email}</p><button onClick={() => {logout();navigate('/login')}} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-600 hover:bg-rose-50"><LogOut size={15}/>Sign out</button></div>}</div></div>
      </header>
      <div className="mx-auto max-w-[1500px] p-5 md:p-8"><Outlet/></div>
    </main>
  </div>
}