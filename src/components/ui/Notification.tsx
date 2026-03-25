interface Props { msg: string; type: 'success' | 'error' }

export const Notification = ({ msg, type }: Props) => (
  <div style={{
    position: 'fixed', bottom: '2rem', left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 9999,
    padding: '10px 22px', borderRadius: '30px',
    fontSize: '0.85rem',
    fontFamily: "'Noto Sans KR', sans-serif",
    animation: 'slideIn 0.3s ease',
    backdropFilter: 'blur(12px)',
    border: `1px solid ${type === 'success' ? 'rgba(125,211,252,0.25)' : 'rgba(248,113,113,0.3)'}`,
    background: type === 'success' ? 'rgba(13,17,23,0.9)' : 'rgba(13,17,23,0.9)',
    color: type === 'success' ? 'var(--accent)' : 'var(--anger)',
    whiteSpace: 'nowrap',
  }}>
    {type === 'success' ? '○ ' : '× '}{msg}
  </div>
)
