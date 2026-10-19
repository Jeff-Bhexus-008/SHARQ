import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import { DemoProvider } from './context/DemoContext'
import { useDemoContext } from './context/useDemoContext'
import { AppLayout } from './components/AppLayout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { getSupabaseClient } from './lib/supabase'
import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import ShortsPage from './pages/ShortsPage'
import WatchPage from './pages/WatchPage'
import CreatorPage from './pages/CreatorPage'
import UploadPage from './pages/UploadPage'
import NotificationsPage from './pages/NotificationsPage'
import ProfilePage from './pages/ProfilePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import NotFoundPage from './pages/NotFoundPage'

function SupabaseAuthBootstrap() {
  const { setSession } = useDemoContext()

  useEffect(() => {
    const client = getSupabaseClient()

    if (!client) {
      return
    }

    client.auth.getSession().then((result) => {
      const { data, error } = result

      if (error || !data.session?.user) {
        setSession(null)
        return
      }

      const user = data.session.user
      setSession({
        name: user.user_metadata?.full_name || user.email?.split('@')[0] || 'SHARQ User',
        email: user.email || '',
      })
    })

    const { data: { subscription } } = client.auth.onAuthStateChange((_, session) => {
      if (!session?.user) {
        setSession(null)
        return
      }

      setSession({
        name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'SHARQ User',
        email: session.user.email || '',
      })
    })

    return () => subscription.unsubscribe()
  }, [setSession])

  return null
}

function App() {
  return (
    <DemoProvider>
      <SupabaseAuthBootstrap />
      <AppLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/shorts" element={<ShortsPage />} />
          <Route path="/watch/:videoId" element={<WatchPage />} />
          <Route path="/creator/:creatorId" element={<CreatorPage />} />
          <Route path="/upload" element={<ProtectedRoute><UploadPage /></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><NotificationsPage /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </AppLayout>
    </DemoProvider>
  )
}

export default App
