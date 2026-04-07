import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { useEntryStore } from '@/store/entryStore'
import { useShallow } from 'zustand/react/shallow'
import { EmotionBadge } from '@/components/day/EmotionBadge'
import { track } from '@/lib/analytics'
import type { EmotionTag } from '@/types'

declare var SpeechRecognition: typeof window.SpeechRecognition

const EMOTION_COLORS: Partial<Record<EmotionTag, string>> = {
  '기쁨': '#f59e0b', '설렘': '#f59e0b',
  '슬픔': '#60a5fa', '그리움': '#60a5fa',
  '분노': '#f87171', '불안': '#a78bfa',
  '평온': '#94a3b8', '피로': '#94a3b8',
}

export const InsightsPage = () => {
  const nav = useNavigate()
  const entries = useEntryStore(useShallow(s => s.entries))

  const sorted = useMemo(() =>
    Object.values(entries).sort((a, b) => a.date.localeCompare(b.date)),
    [entries]
  )

  // Emotion frequency
  const emotionFreq = useMemo(() => {
    const freq: Record<string, number> = {}
    sorted.forEach(e => e.emotions.forEach(em => {
      freq[em.tag] = (freq[em.tag] || 0) + 1
    }))
    return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 6)
  }, [sorted])

  // Trend chart data — dominant emotion intensity per day
  const chartData = useMemo(() => sorted.slice(-14).map(e => {
    const [m, d] = e.date.slice(5).split('-')
    const dominant = e.emotions.sort((a, b) => b.intensity - a.intensity)[0]
    return {
      date: `${parseInt(m)}/${parseInt(d)}`,
      intensity: dominant?.intensity || 0,
      emotion: dominant?.tag || '',
      ribbonColor: e.ribbon?.color || '#60a5fa',
    }
  }), [sorted])

  // Relation changes
  const relationFreq = useMemo(() => {
    const freq: Record<string, number> = {}
    sorted.forEach(e => e.relations.forEach(r => {
      freq[r.name] = (freq[r.name] || 0) + 1
    }))
    return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, 5)
  }, [sorted])

  if (sorted.length === 0) {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '4rem 1.5rem', textAlign: 'center' }}>
        <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>○</div>
        <h3 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.3rem', marginBottom: '8px' }}>
          아직 기록이 없어요
        </h3>
        <p style={{ color: 'var(--text3)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          기록이 쌓이면 감정 트렌드와 관계 변화를 볼 수 있어요
        </p>
        <button
          onClick={() => nav('/')}
          style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '20px', padding: '10px 24px',
            color: 'var(--text2)', cursor: 'pointer', fontSize: '0.85rem',
            fontFamily: "'Noto Sans KR', sans-serif",
          }}
        >
          캘린더로 돌아가기
        </button>
      </div>
    )
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem 1.5rem 5rem' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.8rem', marginBottom: '6px' }}>
          인사이트
        </h2>
        <p style={{ fontSize: '0.82rem', color: 'var(--text3)' }}>
          {sorted.length}일의 감정 패턴을 분석했어요
        </p>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '2rem' }}>
        {[
          { label: '총 기록', value: `${sorted.length}일` },
          { label: '이번 달', value: `${sorted.filter(e => e.date.startsWith(new Date().toISOString().slice(0, 7))).length}일` },
          { label: '언급된 사람', value: `${relationFreq.length}명` },
        ].map(s => (
          <div key={s.label} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius2)', padding: '16px 14px', textAlign: 'center',
          }}>
            <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.6rem', color: 'var(--accent)' }}>
              {s.value}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text3)', marginTop: '4px' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Emotion trend chart */}
      {chartData.length > 1 && (
        <Card title="감정 강도 트렌드 (최근 14일)">
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" tick={{ fill: '#4e637a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 10]} tick={{ fill: '#4e637a', fontSize: 10 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '0.8rem' }}
                labelStyle={{ color: 'var(--text2)' }}
                formatter={(val, _, item) => [
                  `${val} (${(item?.payload as typeof chartData[0])?.emotion ?? ''})`, '강도'
                ]}
              />
              <Line
                type="monotone" dataKey="intensity"
                stroke="var(--accent)" strokeWidth={2}
                dot={{ fill: 'var(--accent)', r: 3 }}
                activeDot={{ r: 5, fill: 'var(--accent2)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* Top emotions */}
      {emotionFreq.length > 0 && (
        <Card title="자주 느낀 감정">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {emotionFreq.map(([tag, count]) => (
              <div key={tag} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <EmotionBadge tag={tag as EmotionTag} size="sm" />
                <span style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>{count}회</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Relations */}
      {relationFreq.length > 0 && (
        <Card title="자주 언급된 사람">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {relationFreq.map(([name, count], i) => (
              <div key={name} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 14px',
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius3)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text4)', fontFamily: "'DM Serif Display', serif" }}>
                    {i + 1}
                  </span>
                  <div style={{
                    width: '28px', height: '28px', borderRadius: '50%',
                    background: 'var(--surface2)', border: '1px solid var(--border2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.8rem', color: 'var(--accent)',
                  }}>
                    {name[0]}
                  </div>
                  <span style={{ fontSize: '0.88rem', color: 'var(--text)' }}>{name}</span>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>{count}회 언급</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

const Card = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div style={{
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '1.25rem', marginBottom: '1.25rem',
  }}>
    <p style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text3)', letterSpacing: '1px', marginBottom: '1rem', textTransform: 'uppercase' }}>
      {title}
    </p>
    {children}
  </div>
)
