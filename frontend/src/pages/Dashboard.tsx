import { useEffect, useMemo, useState } from 'react'
import { Activity, ArrowUpRight, CheckCircle2, Clock3, Plus, Ticket, Users, Zap } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { ticketsApi, usersApi } from '../api/nexus.ts'
import type { AppUser, Ticket as TicketType } from '../types.ts'
import { getErrorMessage } from '../api/client.ts'
import { Empty, Loading, PageTitle, PriorityBadge, StatusBadge } from '../components/ui.tsx'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const [tickets,setTickets] = useState<TicketType[]>([])
  const [users,setUsers] = useState<AppUser[]>([])
  const [loading,setLoading] = useState(true)
  const [error,setError] = useState('')
  useEffect(() => { Promise.all([ticketsApi.list(), usersApi.list()]).then(([t,u])=>{setTickets(t);setUsers(u)}).catch(e=>setError(getErrorMessage(e))).finally(()=>setLoading(false)) }, [])
  const counts = useMemo(() => ({
    total:tickets.length,
    open:tickets.filter(t=>String(t.status).toUpperCase()==='OPEN').length,
    progress:tickets.filter(t=>String(t.status).toUpperCase().includes('PROGRESS')).length,
    resolved:tickets.filter(t=>['RESOLVED','CLOSED'].includes(String(t.status).toUpperCase())).length,
  }),[tickets])
  const chart = useMemo(() => {
    const months = Array.from({length:6},(_,i)=>{const d=new Date();d.setMonth(d.getMonth()-5+i);return {name:d.toLocaleString('en',{month:'short'}),tickets:0}})
    tickets.forEach(t=>{if(t.createdAt){const d=new Date(t.createdAt);const key=d.toLocaleString('en',{month:'short'});const row=months.find(m=>m.name===key);if(row)row.tickets++}})
    return months
  },[tickets])
  if(loading) return <Loading/>
  return <><PageTitle title="Good to see you again" subtitle="Here's what's happening across your support workspace." action={<Link to="/tickets" className="btn-primary"><Plus size={16}/> View tickets</Link>}/>
    {error && <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">{error} — check that the backend is running and your account has access.</div>}
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[
        {label:'Total tickets',value:counts.total,icon:Ticket,tone:'blue',hint:'All support requests'},
        {label:'Open tickets',value:counts.open,icon:Activity,tone:'amber',hint:'Waiting for attention'},
        {label:'In progress',value:counts.progress,icon:Clock3,tone:'violet',hint:'Currently being handled'},
        {label:'Resolved',value:counts.resolved,icon:CheckCircle2,tone:'green',hint:'Closed successfully'},
      ].map(s=><div key={s.label} className="panel p-5"><div className="flex items-center justify-between"><p className="text-xs font-semibold text-slate-500">{s.label}</p><div className={`rounded-xl p-2.5 ${s.tone==='blue'?'bg-blue-50 text-blue-600':s.tone==='amber'?'bg-amber-50 text-amber-600':s.tone==='violet'?'bg-violet-50 text-violet-600':'bg-emerald-50 text-emerald-600'}`}><s.icon size={18}/></div></div><p className="mt-4 font-[Manrope] text-3xl font-extrabold tracking-tight text-slate-900">{s.value}</p><p className="mt-1 text-[11px] text-slate-400">{s.hint}</p></div>)}
    </div>
    <div className="mt-5 grid gap-5 xl:grid-cols-[1.6fr_1fr]">
      <section className="panel p-5 md:p-6"><div className="mb-5 flex items-start justify-between"><div><h3 className="font-[Manrope] text-sm font-extrabold text-slate-900">Ticket activity</h3><p className="mt-1 text-xs text-slate-400">Tickets created in the last six calendar months</p></div><span className="rounded-lg bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-700">LIVE DATA</span></div><div className="h-[240px]"><ResponsiveContainer width="100%" height="100%"><AreaChart data={chart} margin={{top:10,right:8,left:-24,bottom:0}}><defs><linearGradient id="ticketFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3977e8" stopOpacity={.2}/><stop offset="95%" stopColor="#3977e8" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#edf1f6" vertical={false}/><XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize:11,fill:'#94a3b8'}}/><YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{fontSize:11,fill:'#94a3b8'}}/><Tooltip contentStyle={{borderRadius:12,border:'1px solid #e5eaf1',fontSize:12}}/><Area type="monotone" dataKey="tickets" stroke="#3977e8" strokeWidth={2.5} fill="url(#ticketFill)"/></AreaChart></ResponsiveContainer></div></section>
      <section className="panel p-5 md:p-6"><div className="flex items-center justify-between"><div><h3 className="font-[Manrope] text-sm font-extrabold">Workspace snapshot</h3><p className="mt-1 text-xs text-slate-400">Your current team footprint</p></div><Users className="text-slate-300" size={19}/></div><div className="mt-7"><p className="font-[Manrope] text-4xl font-extrabold">{users.length}</p><p className="mt-1 text-xs text-slate-500">Registered users</p></div><div className="mt-6 space-y-3">{(['ADMIN','SUPPORT_AGENT','CUSTOMER'] as const).map(role=>{const n=users.filter(u=>String(u.role).toUpperCase()===role).length;return <div key={role}><div className="mb-1.5 flex justify-between text-xs"><span className="text-slate-500">{role.replace('_',' ')}</span><b className="text-slate-700">{n}</b></div><div className="h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-500" style={{width:users.length?`${n/users.length*100}%`:'0%'}}/></div></div>})}</div><Link to="/users" className="mt-7 inline-flex items-center gap-1 text-xs font-bold text-blue-600">Manage users <ArrowUpRight size={14}/></Link></section>
    </div>
    <section className="panel mt-5 overflow-hidden"><div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h3 className="font-[Manrope] text-sm font-extrabold">Recent tickets</h3><p className="mt-1 text-xs text-slate-400">Latest customer requests</p></div><Link to="/tickets" className="text-xs font-bold text-blue-600">View all →</Link></div>
      {tickets.length===0?<Empty title="No tickets yet" text="When your team creates tickets, they'll appear here."/>:<div className="overflow-x-auto"><table className="w-full text-left text-xs"><thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-400"><tr><th className="px-5 py-3">Ticket</th><th className="px-5 py-3">Priority</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Created</th></tr></thead><tbody className="divide-y divide-slate-100">{tickets.slice(0,6).map(t=><tr key={t.id} className="hover:bg-slate-50/80"><td className="px-5 py-4"><Link to={`/tickets/${t.id}`} className="font-semibold text-slate-800 hover:text-blue-600">{t.title}</Link><p className="mt-1 text-[10px] text-slate-400">TKT-{t.id}</p></td><td className="px-5 py-4"><PriorityBadge value={t.priority}/></td><td className="px-5 py-4"><StatusBadge value={t.status}/></td><td className="px-5 py-4 text-slate-400">{t.createdAt?new Date(t.createdAt).toLocaleDateString():'—'}</td></tr>)}</tbody></table></div>}
    </section>
    <div className="mt-5 flex items-center gap-2 text-[11px] text-slate-400"><Zap size={13} className="text-blue-500"/> Dashboard metrics are calculated from your live NEXUS API data.</div>
  </>
}