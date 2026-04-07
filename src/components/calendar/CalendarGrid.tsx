import { useState, useCallback, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEntryStore } from '@/store/entryStore'
import { useShallow } from 'zustand/react/shallow'
import { getDaysInMonth, getFirstDayOfMonth, toDateStr, isToday, isFuture, formatKorean } from '@/lib/dateUtils'
import { track } from '@/lib/analytics'

const DAY_LABELS = ['일', '월', '화', '수', '목', '금', '토']

export const CalendarGrid = () => {
  const nav = useNavigate()
  const entries = useEntryStore(useShallow(s => s.entries))
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const prevMonth = useCallback(() => {
    if (month === 0) { setYear(y => y - 1); setMonth(11) }
    else setMonth(m => m - 1)
  }, [month])

  const nextMonth = useCallback(() => {
    if (month === 11) { setYear(y => y + 1); setMonth(0) }
    else setMonth(m => m + 1)
  }, [month])

  const handleDayClick = useCallback((dateStr: string) => {
    if (isFuture(dateStr)) return
    track('calendar_date_opened', { date: dateStr, hasEntry: !!entries[dateStr] })
    if (entries[dateStr]) nav(`/day/${dateStr}`)
    else nav(`/record/${dateStr}`)
  }, [entries, nav])

  const cells = useMemo<(number | null)[]>(() => [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ], [firstDay, daysInMonth])

  return (
    <div>
      {/* Month header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <button onClick={prevMonth} style={arrowBtn}>‹</button>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.8rem', color: 'var(--text)', lineHeight: 1 }}>
            {month + 1}월
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text3)', letterSpacing: '2px', marginTop: '2px' }}>
            {year}
          </div>
        </div>
        <button onClick={nextMonth} style={arrowBtn}>›</button>
      </div>

      {/* Day labels */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
        {DAY_LABELS.map((d, i) => (
          <div key={d} style={{
            textAlign: 'center', fontSize: '0.7rem', fontWeight: 600,
            color: i === 0 ? '#f87171' : i === 6 ? 'var(--accent2)' : 'var(--text3)',
            padding: '4px 0', letterSpacing: '1px',
          }}>
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
          const entry = entries[dateStr]
          const _isToday = isToday(dateStr)
          const _isFuture = isFuture(dateStr)
          const isSun = i % 7 === 0
          const isSat = i % 7 === 6

          return (
            <div
              key={dateStr}
              onClick={() => handleDayClick(dateStr)}
              style={{
                position: 'relative',
                aspectRatio: '1',
                borderRadius: 'var(--radius3)',
                border: _isToday
                  ? '1.5px solid var(--accent)'
                  : '1px solid var(--border)',
                background: entry
                  ? 'var(--surface2)'
                  : _isToday
                    ? 'var(--accent-dim)'
                    : 'var(--surface)',
                cursor: _isFuture ? 'default' : 'pointer',
                opacity: _isFuture ? 0.3 : 1,
                transition: 'all 0.15s',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
              }}
              onMouseEnter={(e) => {
                if (!_isFuture) {
                  e.currentTarget.style.borderColor = 'var(--border3)'
                  e.currentTarget.style.background = entry ? 'var(--surface3)' : 'var(--surface2)'
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = _isToday ? 'var(--accent)' : 'var(--border)'
                e.currentTarget.style.background = entry ? 'var(--surface2)' : _isToday ? 'var(--accent-dim)' : 'var(--surface)'
              }}
            >
              {/* Ribbon strip */}
              {entry?.ribbon && (
                <div style={{
                  height: '3px',
                  background: entry.ribbon.color,
                  width: '100%',
                  flexShrink: 0,
                  boxShadow: `0 0 8px ${entry.ribbon.color}60`,
                }} />
              )}

              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '4px 2px' }}>
                {/* Day number */}
                <span style={{
                  fontSize: 'clamp(0.7rem, 1.8vw, 0.9rem)',
                  fontWeight: _isToday ? 600 : 400,
                  color: _isToday
                    ? 'var(--accent)'
                    : isSun ? '#f87171'
                      : isSat ? 'var(--accent2)'
                        : 'var(--text)',
                }}>
                  {day}
                </span>

                {/* Emotion dot */}
                {entry?.emotions?.[0] && (
                  <div style={{
                    width: '5px', height: '5px', borderRadius: '50%',
                    background: entry.ribbon?.color || 'var(--accent)',
                    marginTop: '3px',
                    boxShadow: `0 0 4px ${entry.ribbon?.color || 'var(--accent)'}`,
                  }} />
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div style={{ marginTop: '2rem', display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
        {[
          { color: 'var(--joy)', label: '기쁨/설렘' },
          { color: 'var(--sadness)', label: '슬픔' },
          { color: 'var(--anger)', label: '분노/갈등' },
          { color: 'var(--anxiety)', label: '불안' },
          { color: 'var(--relation)', label: '관계변화' },
          { color: 'var(--highlight)', label: '특별한 일' },
          { color: 'var(--calm)', label: '평온' },
        ].map(l => (
          <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <div style={{ width: '10px', height: '3px', borderRadius: '2px', background: l.color }} />
            <span style={{ fontSize: '0.7rem', color: 'var(--text3)' }}>{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const arrowBtn: React.CSSProperties = {
  background: 'none', border: '1px solid var(--border)',
  color: 'var(--text2)', width: '36px', height: '36px',
  borderRadius: '50%', cursor: 'pointer', fontSize: '1.2rem',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  transition: 'all 0.2s',
}
