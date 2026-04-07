import { CalendarGrid } from '@/components/calendar/CalendarGrid'
import { useEntryStore } from '@/store/entryStore'
import { useShallow } from 'zustand/react/shallow'
import { toDateStr } from '@/lib/dateUtils'

export const CalendarPage = () => {
  const entries = useEntryStore(useShallow(s => s.entries))
  const totalEntries = Object.keys(entries).length

  return (
    <div style={{ maxWidth: '780px', margin: '0 auto', padding: '2rem 1.5rem 5rem' }}>
      {/* Header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: '2rem', color: 'var(--text)', lineHeight: 1.1,
          marginBottom: '6px',
        }}>
          기억 저장소
        </h1>
        <p style={{ fontSize: '0.85rem', color: 'var(--text3)' }}>
          {totalEntries > 0
            ? `${totalEntries}일의 기억이 담겨 있어요`
            : '날짜를 눌러 오늘 하루를 기록해보세요'}
        </p>
      </div>

      <CalendarGrid />
    </div>
  )
}
