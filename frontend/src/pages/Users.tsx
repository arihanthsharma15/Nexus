import { useEffect, useMemo, useState } from 'react'
import { Search, UserRound, Users as UsersIcon } from 'lucide-react'
import { usersApi } from '../api/nexus.ts'
import type { AppUser } from '../types.ts'
import { getErrorMessage } from '../api/client.ts'
import { Alert, Empty, Loading, PageTitle } from '../components/ui.tsx'

export default function UsersPage() {
  const [items,setItems] = useState<AppUser[]>([])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState('')
  const [query,setQuery] = useState('')
  const load=()=>usersApi.list().then(setItems).catch(e=>setError(getErrorMessage(e))).finally(()=>setLoading(false))
  useEffect(()=>{load()},[])
  const filtered=useMemo(()=>items.filter(u=>`${u.fullName} ${u.email} ${u.role}`.toLowerCase().includes(query.toLowerCase())),[items,query])
  const remove=async(id:number)=>{if(!window.confirm('Delete this user? This action cannot be undone.'))return;try{await usersApi.remove(id);setItems(v=>v.filter(u=>u.id!==id))}catch(e){setError(getErrorMessage(e))}}
  if(loading)return <Loading/>
  return <><PageTitle title="People" subtitle="Manage the members registered in your NEXUS workspace."/><div className="mb-5 grid gap-4 sm:grid-cols-3"><div className="panel p-4"><p className="text-xs text-slate-500">Total members</p><p className="mt-2 font-[Manrope] text-2xl font-extrabold">{items.length}</p></div><div className="panel p-4"><p className="text-xs text-slate-500">Support agents</p><p className="mt-2 font-[Manrope] text-2xl font-extrabold">{items.filter(u=>u.role==='SUPPORT_AGENT').length}</p></div><div className="panel p-4"><p className="text-xs text-slate-500">Customers</p><p className="mt-2 font-[Manrope] text-2xl font-extrabold">{items.filter(u=>u.role==='CUSTOMER').length}</p></div></div>{error&&<Alert onClose={()=>setError('')}>{error}</Alert>}
    <section className="panel overflow-hidden"><div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center"><div><h2 className="text-sm font-extrabold">Workspace members</h2><p className="mt-1 text-xs text-slate-400">{filtered.length} people found</p></div><div className="relative sm:w-72"><Search size={15} className="absolute left-3 top-3 text-slate-400"/><input className="field pl-9 text-sm" placeholder="Search people..." value={query} onChange={e=>setQuery(e.target.value)}/></div></div>{filtered.length===0?<Empty title="No users found" text="Try another search term."/>:<div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left text-xs"><thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400"><tr><th className="px-5 py-3">Member</th><th className="px-5 py-3">Role</th><th className="px-5 py-3">Joined</th><th className="px-5 py-3 text-right">Action</th></tr></thead><tbody className="divide-y divide-slate-100">{filtered.map(u=><tr key={u.id} className="hover:bg-slate-50/70"><td className="px-5 py-4"><div className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700">{(u.fullName||'U').split(' ').map(s=>s[0]).slice(0,2).join('').toUpperCase()}</div><div><p className="font-bold text-slate-800">{u.fullName}</p><p className="mt-1 text-[10px] text-slate-400">{u.email}</p></div></div></td><td className="px-5 py-4"><span className={`badge ${u.role==='ADMIN'?'bg-violet-50 text-violet-700':u.role==='SUPPORT_AGENT'?'bg-blue-50 text-blue-700':'bg-slate-100 text-slate-600'}`}>{String(u.role).replace('_',' ')}</span></td><td className="px-5 py-4 text-slate-400">{u.createdAt?new Date(u.createdAt).toLocaleDateString():'—'}</td><td className="px-5 py-4 text-right"><button onClick={()=>remove(u.id)} className="font-semibold text-slate-400 hover:text-rose-600">Remove</button></td></tr>)}</tbody></table></div>}</section>
    <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-400"><UserRound size={14}/> Role assignment is not exposed in the current backend API. User roles are displayed as returned by the server.</div>
  </>
}