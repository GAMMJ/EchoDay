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
    <div style={{ maxWidth: '780px', margin: '0 auto', padding: '2.5rem 1.5rem 5rem' }}>

      {/* Back */}
      <button
        onClick={() => nav('/')}
        style={{
          background: 'none', border: 'none', color: 'var(--text4)',
          cursor: 'pointer', fontSize: '0.82rem', marginBottom: '2rem', padding: 0,
          transition: 'color 0.15s',
        }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--text3)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--text4)')}
      >
        ← 캘린더
      </button>

      {/* Header card */}
      <div style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius2)',
        overflow: 'hidden',
        marginBottom: '1.25rem',
        boxShadow: 'var(--shadow)',
      }}>
        {/* Ribbon bar */}
        {entry.ribbon && (
          <div style={{
            height: '5px',
            background: entry.ribbon.color,
            boxShadow: `0 2px 16px ${entry.ribbon.color}55`,
          }} />
        )}

        <div style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ flex: 1 }}>
              <p style={{
                fontSize: '0.72rem', color: 'var(--text4)',
                marginBottom: '5px', letterSpacing: '1.2px',
                textTransform: 'uppercase',
              }}>
                {formatKorean(date)}
              </p>
              <h2 style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: '1.35rem', color: 'var(--text)', lineHeight: 1.45,
              }}>
                {entry.summary}
              </h2>
            </div>

            {entry.ribbon && (
              <div style={{
                flexShrink: 0,
                padding: '4px 13px',
                borderRadius: '20px',
                background: `${entry.ribbon.color}14`,
                border: `1px solid ${entry.ribbon.color}30`,
                fontSize: '0.72rem',
                color: entry.ribbon.color,
                whiteSpace: 'nowrap',
              }}>
                {entry.ribbon.reason}
              </div>
            )}
          </div>

          {entry.emotions.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '1.25rem' }}>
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
              padding: '11px 15px',
              borderRadius: 'var(--radius)',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderLeft: '3px solid var(--highlight)',
              fontSize: '0.88rem', color: 'var(--text)',
              fontFamily: "'Noto Serif KR', serif", lineHeight: 1.65,
              boxShadow: 'var(--shadow)',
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
          padding: '15px 17px',
          borderRadius: 'var(--radius2)',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          fontSize: '0.88rem', color: 'var(--text2)', lineHeight: 1.85,
          fontFamily: "'Noto Serif KR', serif",
          whiteSpace: 'pre-wrap',
          boxShadow: 'var(--shadow)',
        }}>
          {entry.rawText}
        </div>
      </Section>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '2.5rem' }}>
        <button
          onClick={() => nav(`/record/${date}`)}
          style={{
            flex: 1, padding: '13px',
            background: 'var(--surface)',
            border: '1px solid var(--border2)',
            borderRadius: 'var(--radius2)',
            color: 'var(--text2)',
            fontSize: '0.85rem', cursor: 'pointer',
            boxShadow: 'var(--shadow)',
            transition: 'all 0.18s',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--border3)'; e.currentTarget.style.color = 'var(--text)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.color = 'var(--text2)' }}
        >
          다시 기록하기
        </button>
        <button
          onClick={handleDelete}
          style={{
            padding: '13px 22px',
            background: 'none',
            border: '1px solid rgba(185,28,28,0.2)',
            borderRadius: 'var(--radius2)',
            color: 'var(--anger)',
            fontSize: '0.85rem', cursor: 'pointer',
            transition: 'all 0.18s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(185,28,28,0.06)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'none' }}
        >
          삭제
        </button>
      </div>
    </div>
  )
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{ marginBottom: '1.25rem' }}>
    <p style={{
      fontSize: '0.72rem', fontWeight: 600, color: 'var(--text4)',
      letterSpacing: '1.2px', textTransform: 'uppercase', marginBottom: '10px',
    }}>
      {title}
    </p>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {children}
    </div>
  </div>
)
