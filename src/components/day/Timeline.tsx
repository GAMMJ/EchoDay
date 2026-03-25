import type { TimelineEvent } from '@/types'

interface Props { events: TimelineEvent[] }

export const Timeline = ({ events }: Props) => {
  if (!events.length) return null

  return (
    <div style={{ position: 'relative', paddingLeft: '1.5rem' }}>
      {/* Vertical line */}
      <div style={{
        position: 'absolute', left: '7px', top: '8px',
        bottom: '8px', width: '1px',
        background: 'linear-gradient(to bottom, var(--accent), transparent)',
      }} />

      {events.map((ev, i) => (
        <div key={i} style={{ position: 'relative', marginBottom: i < events.length - 1 ? '1.25rem' : 0 }}>
          {/* Dot */}
          <div style={{
            position: 'absolute', left: '-1.5rem', top: '5px',
            width: '8px', height: '8px', borderRadius: '50%',
            background: 'var(--accent)',
            border: '2px solid var(--bg)',
            boxShadow: '0 0 6px var(--accent)',
          }} />

          <div>
            <span style={{ fontSize: '0.72rem', color: 'var(--accent)', fontWeight: 600, letterSpacing: '0.5px' }}>
              {ev.time}
            </span>
            <p style={{
              fontSize: '0.9rem', color: 'var(--text)',
              marginTop: '2px', lineHeight: 1.6,
              fontFamily: "'Noto Serif KR', serif",
            }}>
              {ev.event}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
