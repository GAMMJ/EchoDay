import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Notification } from '@/components/ui/Notification'
import { CalendarPage } from '@/pages/CalendarPage'
import { useNotification } from '@/hooks/useNotification'
import { useTheme } from '@/hooks/useTheme'

const RecordPage  = lazy(() => import('@/pages/RecordPage').then(m => ({ default: m.RecordPage })))
const DayPage     = lazy(() => import('@/pages/DayPage').then(m => ({ default: m.DayPage })))
const InsightsPage = lazy(() => import('@/pages/InsightsPage').then(m => ({ default: m.InsightsPage })))

export default function App() {
  const { theme, toggle } = useTheme()
  const { notif } = useNotification()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: theme === 'dark'
          ? 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(125,211,252,0.04) 0%, transparent 70%)'
          : 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(37,99,235,0.03) 0%, transparent 70%)',
      }} />

      <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar onThemeToggle={toggle} theme={theme} />
        <main style={{ flex: 1, paddingTop: '60px' }}>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/"             element={<CalendarPage />} />
              <Route path="/record/:date" element={<RecordPage />} />
              <Route path="/day/:date"    element={<DayPage />} />
              <Route path="/insights"     element={<InsightsPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>

      {notif && <Notification msg={notif.msg} type={notif.type} />}
    </div>
  )
}
