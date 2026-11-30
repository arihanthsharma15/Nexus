import { useState, type ReactNode, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, ShieldCheck, Zap } from 'lucide-react'
import { useAuth } from '../auth/AuthContext.tsx'
import { getErrorMessage } from '../api/client.ts'

function AuthFrame({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return <div className="flex min-h-screen bg-white"><div className="hidden w-[46%] flex-col justify-between overflow-hidden bg-[#101d35] p-12 text-white lg:flex"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500"><Zap fill="currentColor"/></div><span className="font-[Manrope] text-2xl font-extrabold">NEXUS<span className="text-blue-400">.</span></span></div><div className="relative z-10 max-w-lg"><div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-blue-200"><ShieldCheck size={14}/> Enterprise support, simplified</div><h1 className="font-[Manrope] text-5xl font-extrabold leading-[1.12] tracking-tight">Every customer<br/>conversation.<br/><span className="text-blue-400">One workspace.</span></h1><p className="mt-6 max-w-md text-sm leading-7 text-slate-300">Bring your support operations together with a calmer, clearer way to manage every request.</p></div><div className="flex items-center justify-between text-xs text-slate-400"><span>© 2026 NEXUS Workspace</span><span>Built for teams that care.</span></div><div className="pointer-events-none absolute -bottom-40 left-20 h-96 w-96 rounded-full border border-blue-400/20"/><div className="pointer-events-none absolute -bottom-20 left-40 h-72 w-72 rounded-full border border-blue-400/20"/></div><div className="flex flex-1 items-center justify-center px-6 py-12"><div className="w-full max-w-[420px]"><div className="mb-9 lg:hidden"><div className="flex items-center gap-2 font-[Manrope] text-2xl font-extrabold"><Zap className="text-blue-600"/>NEXUS.</div></div><p className="mb-2 text-xs font-bold uppercase tracking-[.15em] text-blue-600">Welcome to NEXUS</p><h2 className="font-[Manrope] text-3xl font-extrabold tracking-tight text-slate-900">{title}</h2><p className="mt-2 text-sm text-slate-500">{subtitle}</p><div className="mt-8">{children}</div><p className="mt-10 text-center text-xs text-slate-400">Secure workspace · JWT authentication</p></div></div></div>
}
export function LoginPage() {
  const { login, token } = useAuth()
  const navigate = useNavigate()
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [show,setShow] = useState(false)
  const [error,setError] = useState('')
  const [busy,setBusy] = useState(false)
  if (token) return <Navigate to="/" replace/>
  const submit = async (e: FormEvent) => { e.preventDefault(); setError(''); setBusy(true); try { await login(email,password); navigate('/') } catch(err) { setError(getErrorMessage(err)) } finally { setBusy(false) } }
  return <AuthFrame title="Sign in to your account" subtitle="Enter your credentials to access your support workspace."><form onSubmit={submit} className="space-y-5">
    {error && <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
    <label className="block"><span className="mb-2 block text-xs font-bold text-slate-700">Work email</span><input className="field" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com"/></label>
    <label className="block"><span className="mb-2 block text-xs font-bold text-slate-700">Password</span><div className="relative"><input className="field pr-11" type={show?'text':'password'} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter your password"/><button type="button" onClick={()=>setShow(!show)} className="absolute right-3 top-3 text-slate-400">{show?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>
    <button disabled={busy} className="btn-primary w-full py-3 disabled:opacity-60">{busy?'Signing in...':'Sign in'} <ArrowRight size={16}/></button>
    <p className="text-center text-sm text-slate-500">New to NEXUS? <Link className="font-bold text-blue-600 hover:text-blue-700" to="/register">Create an account</Link></p>
  </form></AuthFrame>
}
export function RegisterPage() {
  const { register, token } = useAuth()
  const navigate = useNavigate()
  const [fullName,setFullName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')
  const [busy,setBusy] = useState(false)
  if (token) return <Navigate to="/" replace/>
  const submit = async (e: FormEvent) => { e.preventDefault(); setError(''); setBusy(true); try { await register(fullName,email,password); navigate('/') } catch(err) { setError(getErrorMessage(err)) } finally { setBusy(false) } }
  return <AuthFrame title="Create your account" subtitle="Start managing support conversations in one place."><form onSubmit={submit} className="space-y-5">
    {error && <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
    <label className="block"><span className="mb-2 block text-xs font-bold text-slate-700">Full name</span><input className="field" required value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Your full name"/></label>
    <label className="block"><span className="mb-2 block text-xs font-bold text-slate-700">Work email</span><input className="field" type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com"/></label>
    <label className="block"><span className="mb-2 block text-xs font-bold text-slate-700">Password</span><input className="field" type="password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>
    <button disabled={busy} className="btn-primary w-full py-3 disabled:opacity-60">{busy?'Creating account...':'Create account'} <ArrowRight size={16}/></button>
    <p className="text-center text-sm text-slate-500">Already registered? <Link className="font-bold text-blue-600" to="/login">Sign in</Link></p>
  </form></AuthFrame>
}