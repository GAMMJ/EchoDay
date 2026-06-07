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
  const hasText = !!text.trim()

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2.5rem 1.5rem 5rem' }}>

      {/* Back */}
      <button
        onClick={() => nav('/')}
        style={{
          background: 'none', border: 'none', color: 'var(--text4)',
          cursor: 'pointer', fontSize: '0.82rem', marginBottom: '2rem', padding: 0,
          display: 'flex', alignItems: 'center', gap: '5px',
          transition: 'color 0.15s',
        }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--text3)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--text4)')}
      >
        ← 캘린더
      </button>

      {/* Date header */}
      <div style={{ marginBottom: '2.5rem' }}>
        <h2 style={{
          fontFamily: "'DM Serif Display', serif",
          fontSize: '1.7rem', color: 'var(--text)', lineHeight: 1.2,
          marginBottom: '5px',
        }}>
          {formatKorean(date)}
        </h2>
        <p style={{ fontSize: '0.84rem', color: 'var(--text3)' }}>
          오늘 하루 어떠셨나요?
        </p>
      </div>

      {step === 'analyzing' ? (
        <AnalyzingState />
      ) : (
        <>
          {/* Voice recorder */}
          <div style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius2)',
            padding: '2rem',
            marginBottom: '1.25rem',
            textAlign: 'center',
            boxShadow: 'var(--shadow)',
          }}>
            <VoiceRecorder onTextChange={setText} currentText={text} />
          </div>

          {/* Textarea */}
          <div style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '0.78rem', color: 'var(--text4)', letterSpacing: '0.3px' }}>
                직접 입력하거나 음성 인식 결과를 편집하세요
              </label>
              <span style={{
                fontSize: '0.73rem',
                color: charCount > 50 ? 'var(--accent)' : 'var(--text4)',
                transition: 'color 0.2s',
              }}>
                {charCount}자
              </span>
            </div>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="오늘 있었던 일, 만난 사람, 느낀 감정을 자유롭게 적어주세요..."
              style={{
                width: '100%', minHeight: '190px',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius2)',
                padding: '15px 17px',
                color: 'var(--text)', fontSize: '0.92rem', lineHeight: 1.75,
                fontFamily: "'Noto Serif KR', serif",
                resize: 'vertical', outline: 'none',
                boxShadow: 'var(--shadow)',
                transition: 'border-color 0.2s, box-shadow 0.2s',
              }}
              onFocus={e => {
                e.target.style.borderColor = 'var(--accent)'
                e.target.style.boxShadow = `var(--shadow), 0 0 0 3px var(--accent-dim)`
              }}
              onBlur={e => {
                e.target.style.borderColor = 'var(--border)'
                e.target.style.boxShadow = 'var(--shadow)'
              }}
            />
          </div>

          {/* Error */}
          {step === 'error' && (
            <div style={{
              background: 'rgba(185,28,28,0.06)',
              border: '1px solid rgba(185,28,28,0.18)',
              borderRadius: 'var(--radius2)',
              padding: '11px 15px',
              marginBottom: '1rem',
              color: 'var(--anger)',
              fontSize: '0.84rem',
              lineHeight: 1.5,
            }}>
              ⚠ {errorMsg}
            </div>
          )}

          {/* Analyze button */}
          <button
            onClick={handleAnalyze}
            disabled={!hasText}
            style={{
              width: '100%', padding: '15px',
              background: hasText
                ? 'var(--accent)'
                : 'var(--surface2)',
              border: hasText
                ? 'none'
                : '1px solid var(--border)',
              borderRadius: 'var(--radius2)',
              color: hasText ? '#fff' : 'var(--text4)',
              fontSize: '0.93rem', fontWeight: 600,
              cursor: hasText ? 'pointer' : 'not-allowed',
              letterSpacing: '0.5px',
              transition: 'all 0.2s',
              boxShadow: hasText ? '0 4px 14px var(--accent-glow)' : 'none',
            }}
            onMouseEnter={e => { if (hasText) e.currentTarget.style.background = 'var(--accent2)' }}
            onMouseLeave={e => { if (hasText) e.currentTarget.style.background = 'var(--accent)' }}
          >
            ✦ AI로 기억 정리하기
          </button>
        </>
      )}
    </div>
  )
}

const AnalyzingState = () => (
  <div style={{ textAlign: 'center', padding: '4.5rem 0' }}>
    <div style={{
      width: '64px', height: '64px', borderRadius: '50%',
      border: '1.5px solid var(--accent)',
      margin: '0 auto 2rem',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      animation: 'breath 2s ease-in-out infinite',
      boxShadow: '0 0 0 0 var(--accent-glow)',
    }}>
      <div style={{
        width: '18px', height: '18px', borderRadius: '50%',
        background: 'var(--accent)',
        opacity: 0.85,
      }} />
    </div>
    <p style={{
      fontFamily: "'DM Serif Display', serif",
      fontSize: '1.25rem', color: 'var(--text)',
      marginBottom: '8px',
    }}>
      기억을 정리하고 있어요
    </p>
    <p style={{ fontSize: '0.82rem', color: 'var(--text3)', lineHeight: 1.6 }}>
      타임라인, 감정, 관계를 분석하는 중...
    </p>
  </div>
)
