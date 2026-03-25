import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { VoiceRecorder } from '@/components/record/VoiceRecorder'
import { useEntryStore } from '@/store/entryStore'
import { analyzeDay } from '@/lib/gemini'
import { formatKorean } from '@/lib/dateUtils'
import { track } from '@/lib/analytics'
import type { DayEntry } from '@/types'

type Step = 'input' | 'analyzing' | 'error'

export const RecordPage = () => {
  const { date } = useParams<{ date: string }>()
  const nav = useNavigate()
  const { saveEntry } = useEntryStore()

  const [text, setText] = useState('')
  const [step, setStep] = useState<Step>('input')
  const [errorMsg, setErrorMsg] = useState('')

  if (!date) { nav('/'); return null }

  const handleAnalyze = async () => {
    if (!text.trim()) return
    setStep('analyzing')
    track('entry_analyzed', { date, textLength: text.length })

    try {
      const result = await analyzeDay(text, date)
      const now = new Date().toISOString()
      const entry: DayEntry = {
        date,
        rawText: text,
        ...result,
        createdAt: now,
        updatedAt: now,
      }
      saveEntry(entry)
      track('entry_saved', { date, ribbonType: result.ribbon?.type })
      nav(`/day/${date}`)
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : '분석 중 오류가 발생했어요.')
      setStep('error')
    }
  }

  const charCount = text.length

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2rem 1.5rem 5rem' }}>
      {/* Back */}
      <button
        onClick={() => nav('/')}
        style={{ background: 'none', border: 'none', color: 'var(--text3)', cursor: 'pointer', fontSize: '0.85rem', marginBottom: '1.5rem', padding: 0 }}
      >
        ← 캘린더
      </button>

      {/* Date */}
      <div style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.6rem', color: 'var(--text)' }}>
          {formatKorean(date)}
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--text3)', marginTop: '4px' }}>
          오늘 하루 어떠셨나요?
        </p>
      </div>

      {step === 'analyzing' ? (
        <AnalyzingState />
      ) : (
        <>
          {/* Voice recorder */}
          <div style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', padding: '2rem',
            marginBottom: '1.5rem', textAlign: 'center',
          }}>
            <VoiceRecorder onTextChange={setText} currentText={text} />
          </div>

          {/* Text area */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text3)' }}>직접 입력하거나 음성 인식 결과를 편집하세요</label>
              <span style={{ fontSize: '0.75rem', color: charCount > 50 ? 'var(--accent)' : 'var(--text4)' }}>
                {charCount}자
              </span>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="오늘 있었던 일, 만난 사람, 느낀 감정을 자유롭게 적어주세요..."
              style={{
                width: '100%', minHeight: '180px',
                background: 'var(--surface)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius2)', padding: '14px 16px',
                color: 'var(--text)', fontSize: '0.92rem', lineHeight: 1.7,
                fontFamily: "'Noto Serif KR', serif",
                resize: 'vertical', outline: 'none',
              }}
              onFocus={(e) => (e.target.style.borderColor = 'var(--accent)')}
              onBlur={(e) => (e.target.style.borderColor = 'var(--border)')}
            />
          </div>

          {step === 'error' && (
            <div style={{
              background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)',
              borderRadius: 'var(--radius2)', padding: '12px 16px', marginBottom: '1rem',
              color: 'var(--anger)', fontSize: '0.85rem',
            }}>
              ⚠️ {errorMsg}
            </div>
          )}

          {/* Analyze button */}
          <button
            onClick={handleAnalyze}
            disabled={!text.trim()}
            style={{
              width: '100%', padding: '15px',
              background: text.trim() ? 'linear-gradient(135deg, rgba(125,211,252,0.15), rgba(56,189,248,0.1))' : 'var(--surface)',
              border: `1px solid ${text.trim() ? 'var(--accent)' : 'var(--border)'}`,
              borderRadius: 'var(--radius2)',
              color: text.trim() ? 'var(--accent)' : 'var(--text4)',
              fontSize: '0.95rem', fontWeight: 600,
              cursor: text.trim() ? 'pointer' : 'not-allowed',
              fontFamily: "'Noto Sans KR', sans-serif",
              transition: 'all 0.2s',
              letterSpacing: '0.5px',
            }}
          >
            ✦ AI로 기억 정리하기
          </button>
        </>
      )}
    </div>
  )
}

const AnalyzingState = () => (
  <div style={{ textAlign: 'center', padding: '4rem 0' }}>
    <div style={{
      width: '60px', height: '60px', borderRadius: '50%',
      border: '2px solid var(--accent)',
      margin: '0 auto 2rem',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      animation: 'breath 2s ease-in-out infinite',
      boxShadow: '0 0 30px rgba(125,211,252,0.2)',
    }}>
      <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--accent)' }} />
    </div>
    <p style={{ fontFamily: "'DM Serif Display', serif", fontSize: '1.2rem', color: 'var(--text)', marginBottom: '8px' }}>
      기억을 정리하고 있어요
    </p>
    <p style={{ fontSize: '0.82rem', color: 'var(--text3)' }}>
      타임라인, 감정, 관계를 분석 중...
    </p>
  </div>
)
