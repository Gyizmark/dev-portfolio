import { useState } from 'react'
import { Outlet, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import Sidebar from '../components/admin/Sidebar'
import AdminHeader from '../components/admin/AdminHeader'

export default function AdminLayout() {
  const { isAuthenticated } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />
  }

  return (
    <div className="min-h-screen bg-terminal-bg text-terminal-text flex">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Main content — offset by sidebar width on large screens */}
      <div className="flex-1 flex flex-col min-h-screen lg:ml-64">
        <AdminHeader onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 p-5 md:p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
