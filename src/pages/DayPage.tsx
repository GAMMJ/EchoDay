import { useParams, useNavigate } from 'react-router-dom'
import { useEntryStore } from '@/store/entryStore'
import { formatKorean } from '@/lib/dateUtils'
import { EmotionBadge } from '@/components/day/EmotionBadge'
import { Timeline } from '@/components/day/Timeline'
import { RelationCard } from '@/components/day/RelationCard'
import { track } from '@/lib/analytics'
import type { EmotionTag } from '@/types'

export const DayPage = () => {
  const { date } = useParams<{ date: string }>()
  const nav = useNavigate()
  const { getEntry, deleteEntry } = useEntryStore()

  if (!date) { nav('/'); return null }
  const entry = getEntry(date)
  if (!entry) { nav(`/record/${date}`); return null }

  const handleDelete = () => {
    if (confirm('이 날의 기록을 삭제할까요?')) {
      deleteEntry(date)
      track('entry_deleted', { date })
      nav('/')
    }
  }

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', padding: '2rem 1.5rem 5rem' }}>
      {/* Back */}
      <button
        onClick={() => nav('/')}
        style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: '0.85rem', marginBottom: '1.5rem', padding: 0 }}
      >
        ← 캘린더
      </button>

      {/* Header with ribbon */}
      <div style={{
        background: 'var(--surface)', border: '1px solid var(--border)',
        borderRadius: 'var(--radius)', overflow: 'hidden', marginBottom: '1.5rem',
      }}>
        {entry.ribbon && (
          <div style={{
            height: '4px', background: entry.ribbon.color,
            boxShadow: `0 0 20px ${entry.ribbon.color}50`,
          }} />
        )}
        <div style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text3)', marginBottom: '4px', letterSpacing: '1px' }}>
                {formatKorean(date)}
              </p>
              <h2 style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: '1.3rem', color: 'var(--text)', lineHeight: 1.4,
                maxWidth: '380px',
              }}>
                {entry.summary}
              </h2>
            </div>
            {entry.ribbon && (
              <div style={{
                flexShrink: 0, padding: '4px 12px', borderRadius: '20px',
                background: `${entry.ribbon.color}15`,
                border: `1px solid ${entry.ribbon.color}30`,
                fontSize: '0.72rem', color: entry.ribbon.color,
                marginLeft: '1rem',
              }}>
                {entry.ribbon.reason}
              </div>
            )}
          </div>

          {/* Emotions row */}
          {entry.emotions.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '1rem' }}>
              {entry.emotions.map((em, i) => (
                <EmotionBadge key={i} tag={em.tag as EmotionTag} intensity={em.intensity} size="sm" />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Highlights */}
      {entry.highlights.length > 0 && (
        <Section title="✦ 오늘의 하이라이트">
          {entry.highlights.map((h, i) => (
            <div key={i} style={{
              padding: '10px 14px', borderRadius: 'var(--radius2)',
              background: 'var(--surface)', border: '1px solid var(--border)',
              fontSize: '0.88rem', color: 'var(--text)',
              fontFamily: "'Noto Serif KR', serif", lineHeight: 1.6,
              borderLeft: '3px solid var(--highlight)',
            }}>
              {h}
            </div>
          ))}
        </Section>
      )}

      {/* Timeline */}
      {entry.timeline.length > 0 && (
        <Section title="○ 타임라인">
          <Timeline events={entry.timeline} />
        </Section>
      )}

      {/* Relations */}
      {entry.relations.length > 0 && (
        <Section title="◇ 관계 변화">
          <RelationCard relations={entry.relations} />
        </Section>
      )}

      {/* Raw text */}
      <Section title="원문 기록">
        <div style={{
          padding: '14px 16px', borderRadius: 'var(--radius2)',
          background: 'var(--surface)', border: '1px solid var(--border)',
          fontSize: '0.88rem', color: 'var(--text2)', lineHeight: 1.8,
          fontFamily: "'Noto Serif KR', serif",
          whiteSpace: 'pre-wrap',
        }}>
          {entry.rawText}
        </div>
      </Section>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '2rem' }}>
        <button
          onClick={() => nav(`/record/${date}`)}
          style={{
            flex: 1, padding: '12px',
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius2)', color: 'var(--text2)',
            fontSize: '0.85rem', cursor: 'pointer',
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          다시 기록하기
        </button>
        <button
          onClick={handleDelete}
          style={{
            padding: '12px 20px',
            background: 'none', border: '1px solid rgba(248,113,113,0.2)',
            borderRadius: 'var(--radius2)', color: 'var(--anger)',
            fontSize: '0.85rem', cursor: 'pointer',
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          삭제
        </button>
      </div>
    </div>
  )
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ marginBottom: '1.5rem' }}>
    <p style={{
      fontSize: '0.75rem', fontWeight: 600, color: 'var(--text3)',
      letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '10px',
    }}>
      {title}
    </p>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {children}
    </div>
  </div>
)
