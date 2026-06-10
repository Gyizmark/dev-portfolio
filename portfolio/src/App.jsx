import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import MainLayout from './layouts/MainLayout'
import AdminLayout from './layouts/AdminLayout'
import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'
import BlogPage from './pages/BlogPage'
import BlogPostPage from './pages/BlogPostPage'
import NotFoundPage from './pages/NotFoundPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminOverviewPage from './pages/admin/AdminOverviewPage'
import AdminMessagesPage from './pages/admin/AdminMessagesPage'
import AdminMessageDetailPage from './pages/admin/AdminMessageDetailPage'
import AdminBlogListPage from './pages/admin/AdminBlogListPage'
import AdminBlogEditPage from './pages/admin/AdminBlogEditPage'
import { AdminProjectsPage } from './pages/admin/AdminPlaceholderPages'
import AdminSettingsPage from './pages/admin/AdminSettingsPage'

export default function App() {
  return (
    <AuthProvider>
      <div className="noise-overlay" aria-hidden="true" />
      <Routes>
        {/* ── Public portfolio routes ── */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* ── Admin auth (no layout) ── */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* ── Protected admin routes ── */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminOverviewPage />} />
          <Route path="messages" element={<AdminMessagesPage />} />
          <Route path="messages/:id" element={<AdminMessageDetailPage />} />
          <Route path="blog" element={<AdminBlogListPage />} />
          <Route path="blog/:id" element={<AdminBlogEditPage />} />
          <Route path="projects" element={<AdminProjectsPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}
