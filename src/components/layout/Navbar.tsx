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
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
      height: '60px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 2rem',
      background: theme === 'dark'
        ? 'rgba(7,12,22,0.88)'
        : 'rgba(239,234,224,0.90)',
      backdropFilter: 'blur(24px)',
      WebkitBackdropFilter: 'blur(24px)',
      borderBottom: '1px solid var(--border)',
    }}>

      {/* Logo */}
      <div
        onClick={() => nav('/')}
        style={{ display: 'flex', alignItems: 'center', gap: '11px', cursor: 'pointer', userSelect: 'none' }}
      >
        {/* Echo wave icon */}
        <svg width="22" height="18" viewBox="0 0 22 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0"   width="22" height="3.5" rx="1.75" fill="var(--accent)" opacity="1"/>
          <rect x="0" y="7.2" width="15" height="3.5" rx="1.75" fill="var(--accent)" opacity="0.55"/>
          <rect x="0" y="14.5" width="9" height="3.5" rx="1.75" fill="var(--accent)" opacity="0.25"/>
        </svg>

        <div style={{ lineHeight: 1 }}>
          <div style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: '1.15rem',
            color: 'var(--text)',
            letterSpacing: '0.3px',
          }}>
            EchoDay
          </div>
          <div style={{
            fontSize: '0.65rem',
            color: 'var(--text4)',
            letterSpacing: '1.2px',
            marginTop: '2px',
            textTransform: 'uppercase',
          }}>
            기억 저장소
          </div>
        </div>
      </div>

      {/* Right side */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
        {/* Nav links */}
        {links.map(l => {
          const active = pathname === l.path
          return (
            <button
              key={l.path}
              onClick={() => nav(l.path)}
              style={{
                background: active ? 'var(--accent-glow)' : 'transparent',
                border: 'none',
                color: active ? 'var(--accent)' : 'var(--text3)',
                padding: '6px 14px',
                borderRadius: '8px',
                fontSize: '0.85rem',
                cursor: 'pointer',
                fontWeight: active ? 600 : 400,
                transition: 'all 0.18s',
                letterSpacing: '0.2px',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.color = 'var(--text2)' }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.color = 'var(--text3)' }}
            >
              {l.label}
            </button>
          )
        })}

        {/* Divider */}
        <div style={{
          width: '1px', height: '18px',
          background: 'var(--border2)',
          margin: '0 8px',
        }} />

        {/* Theme toggle */}
        <button
          onClick={onThemeToggle}
          title={theme === 'dark' ? '라이트 모드' : '다크 모드'}
          style={{
            width: '34px', height: '34px',
            background: 'var(--surface2)',
            border: '1px solid var(--border2)',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '1rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.18s',
            color: 'var(--text3)',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border3)'; e.currentTarget.style.background = 'var(--surface3)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.background = 'var(--surface2)' }}
        >
          {theme === 'dark' ? '☀' : '◐'}
        </button>
      </div>
    </nav>
  )
}
