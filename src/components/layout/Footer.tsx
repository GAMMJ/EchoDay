import { useNavigate } from 'react-router-dom'

export const Footer = () => {
  const nav = useNavigate()

  const links = [
    { path: '/',         label: '캘린더' },
    { path: '/insights', label: '인사이트' },
  ]

  return (
    <footer style={{
      marginTop: 'auto',
      borderTop: '1px solid var(--border)',
      background: 'var(--surface)',
      padding: '2.5rem 2rem 5rem',
    }}>
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
      }}>
        {/* Top row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
          {/* Brand */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                width: '24px', height: '24px', borderRadius: '50%',
                border: '1.5px solid var(--accent)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'var(--accent)' }} />
              </div>
              <span style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: '1.05rem',
                color: 'var(--text)',
                letterSpacing: '0.5px',
              }}>
                EchoDay
              </span>
            </div>
            <p style={{
              fontSize: '0.75rem',
              color: 'var(--text3)',
              fontFamily: "'Noto Sans KR', sans-serif",
              lineHeight: 1.6,
              maxWidth: '250px',
            }}>
              하루를 말하면, AI가 기억합니다.<br />
              감정·타임라인·관계를 자동으로 정리해드려요.
            </p>
          </div>

          {/* Nav links */}
          <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{
              fontSize: '0.65rem',
              color: 'var(--text3)',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              fontFamily: "'Noto Sans KR', sans-serif",
            }}>
              메뉴
            </span>
            {links.map(l => (
              <button
                key={l.path}
                onClick={() => nav(l.path)}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  color: 'var(--text2)',
                  fontFamily: "'Noto Sans KR', sans-serif",
                  textAlign: 'left',
                  transition: 'color 0.15s',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text2)')}
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom row */}
        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}>
          <span style={{
            fontSize: '0.72rem',
            color: 'var(--text3)',
            fontFamily: "'Noto Sans KR', sans-serif",
          }}>
            © {new Date().getFullYear()} EchoDay. All rights reserved.
          </span>
          <span style={{
            fontSize: '0.72rem',
            color: 'var(--text3)',
            fontFamily: "'Noto Sans KR', sans-serif",
            letterSpacing: '0.3px',
          }}>
            Powered by Gemini AI
          </span>
        </div>
      </div>
    </footer>
  )
}
