import type { RelationEntry, RelationChange } from '@/types'

const CHANGE_STYLE: Record<RelationChange, { color: string; icon: string }> = {
  '긍정':     { color: 'var(--relation)', icon: '↑' },
  '부정':     { color: 'var(--anger)',    icon: '↓' },
  '중립':     { color: 'var(--calm)',     icon: '→' },
  '새로운만남': { color: 'var(--highlight)', icon: '✦' },
  '갈등':     { color: 'var(--anger)',    icon: '⚡' },
  '화해':     { color: 'var(--relation)', icon: '♡' },
}

interface Props { relations: RelationEntry[] }

export const RelationCard = ({ relations }: Props) => {
  if (!relations.length) return null

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {relations.map((r, i) => {
        const style = CHANGE_STYLE[r.change] || { color: 'var(--text2)', icon: '·' }
        return (
          <div key={i} style={{
            display: 'flex', alignItems: 'flex-start', gap: '12px',
            padding: '12px 14px',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius2)',
          }}>
            <div style={{
              width: '32px', height: '32px', borderRadius: '50%',
              background: `${style.color}18`,
              border: `1px solid ${style.color}40`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, fontSize: '0.85rem', color: style.color, fontWeight: 700,
            }}>
              {r.name[0]}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '3px' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text)' }}>{r.name}</span>
                <span style={{
                  fontSize: '0.7rem', color: style.color,
                  border: `1px solid ${style.color}40`,
                  borderRadius: '10px', padding: '1px 8px',
                }}>
                  {style.icon} {r.change}
                </span>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text2)', lineHeight: 1.5 }}>{r.note}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
