import { useNavigate, useLocation } from 'react-router-dom'

interface NavbarProps {
  onThemeToggle: () => void
  theme: 'light' | 'dark'
}

export const Navbar = ({ onThemeToggle, theme }: NavbarProps) => {
  const nav = useNavigate()
  const { pathname } = useLocation()

  const links = [
    { path: '/',         label: '캘린더' },
    { path: '/insights', label: '인사이트' },
  ]

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      height: '58px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 2rem',
      background: theme === 'dark'
        ? 'rgba(13,17,23,0.85)'
        : 'rgba(240,236,227,0.92)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid var(--border)',
    }}>
      {/* Logo */}
      <div
        onClick={() => nav('/')}
        style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
      >
        <div style={{
          width: '28px', height: '28px', borderRadius: '50%',
          border: '1.5px solid var(--accent)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent)' }} />
        </div>
        <div>
          <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.1rem', color: 'var(--text)', letterSpacing: '0.5px' }}>
            EchoDay
          </span>
          <span style={{ fontSize: '0.7rem', color: 'var(--text3)', marginLeft: '6px', letterSpacing: '1px' }}>
            기억 저장소
          </span>
        </div>
      </div>

      {/* Nav links */}
      <div style={{ display: 'flex', gap: '4px' }}>
        {links.map(l => (
          <button
            key={l.path}
            onClick={() => nav(l.path)}
            style={{
              background: pathname === l.path ? 'var(--accent-glow)' : 'var(--surface)',
              border: '1px solid var(--border2)',
              color: pathname === l.path ? 'var(--accent)' : 'var(--text2)',
              padding: '6px 16px', borderRadius: '20px',
              fontSize: '0.85rem', cursor: 'pointer',
              fontFamily: "'Noto Sans KR', sans-serif",
              transition: 'all 0.2s',
              boxShadow: pathname === l.path
                ? '0 2px 8px var(--accent-glow), inset 0 1px 0 rgba(255,255,255,0.1)'
                : '0 1px 3px rgba(0,0,0,0.12), inset 0 1px 0 rgba(255,255,255,0.06)',
}}
          >
            {l.label}
          </button>
        ))}

        {/* Theme toggle */}
        <button
          onClick={onThemeToggle}
          style={{
            background: 'none',
            border: '1px solid var(--border2)',
            borderRadius: '20px',
            padding: '5px 12px',
            cursor: 'pointer',
            fontSize: '0.85rem',
            color: 'var(--text2)',
            transition: 'all 0.2s',
          }}
        >
          {theme === 'dark' ? '☀️ 라이트' : '🌙 다크'}
        </button>
      </div>
    </nav>
  )
}
