import { useTheme } from './hooks/useTheme'
import { Navbar } from '@/components/layout/Navbar'

export default function App() {
  const { theme, toggle } = useTheme()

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
      </div>
    </div>
  )
}
