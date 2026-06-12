import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ProtectedRoute } from '@/components/layout/ProtectedRoute'
import { AppLayout } from '@/components/layout/AppLayout'
import { useAuthStore } from '@/store/authStore'
import Connect from '@/pages/Connect'
import Dashboard from '@/pages/Dashboard'
import Products from '@/pages/Products'
import BulkEditor from '@/pages/BulkEditor'
import Jobs from '@/pages/Jobs'
import JobDetail from '@/pages/JobDetail'
import Settings from '@/pages/Settings'

function RootRedirect() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated())
  return <Navigate to={isAuthenticated ? '/dashboard' : '/connect'} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/connect" element={<Connect />} />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/bulk-editor" element={<BulkEditor />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:jobId" element={<JobDetail />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<RootRedirect />} />
      </Routes>
    </BrowserRouter>
  )
}
