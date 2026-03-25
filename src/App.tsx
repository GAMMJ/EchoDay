import { Routes, Route } from 'react-router-dom'
import { Navbar } from '@/components/layout/Navbar'
import { Notification } from '@/components/ui/Notification'
import { CalendarPage } from '@/pages/CalendarPage'
import { RecordPage } from '@/pages/RecordPage'
import { DayPage } from '@/pages/DayPage'
import { InsightsPage } from '@/pages/InsightsPage'
import { useNotification } from '@/hooks/useNotification'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()
  const { notif } = useNotification()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <div style={{
        position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
        background: theme === 'dark'
          ? 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(125,211,252,0.04) 0%, transparent 70%)'
          : 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(37,99,235,0.03) 0%, transparent 70%)',
      }} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar onThemeToggle={toggle} theme={theme} />
        <Routes>
          <Route path="/"             element={<CalendarPage />} />
          <Route path="/record/:date" element={<RecordPage />} />
          <Route path="/day/:date"    element={<DayPage />} />
          <Route path="/insights"     element={<InsightsPage />} />
        </Routes>
      </div>

      {notif && <Notification msg={notif.msg} type={notif.type} />}
    </div>
  )
}
