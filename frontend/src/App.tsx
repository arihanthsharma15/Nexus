import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './auth/AuthContext.tsx'
import Shell from './components/Shell.tsx'
import Dashboard from './pages/Dashboard.tsx'
import TicketsPage from './pages/Tickets.tsx'
import TicketDetailPage from './pages/TicketDetail.tsx'
import UsersPage from './pages/Users.tsx'
import { LoginPage, RegisterPage } from './pages/AuthPages.tsx'

function Protected() {
  const { token } = useAuth()
  return token ? <Shell/> : <Navigate to="/login" replace/>
}
export default function App() {
  return <Routes>
    <Route path="/login" element={<LoginPage/>}/>
    <Route path="/register" element={<RegisterPage/>}/>
    <Route element={<Protected/>}>
      <Route path="/" element={<Dashboard/>}/>
      <Route path="/tickets" element={<TicketsPage/>}/>
      <Route path="/tickets/:id" element={<TicketDetailPage/>}/>
      <Route path="/users" element={<UsersPage/>}/>
    </Route>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes>
}