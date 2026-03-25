import { useState, useRef } from 'react'
import { useSpeech } from '@/hooks/useSpeech'

interface Props {
  onTextChange: (text: string) => void
  currentText: string
}

export const VoiceRecorder = ({ onTextChange, currentText }: Props) => {
  const { status, interimText, error, start, stop } = useSpeech()
  const textRef = useRef(currentText)
  textRef.current = currentText

  const isListening = status === 'listening'
  const isUnsupported = status === 'unsupported'

  const handleToggle = () => {
    if (isListening) {
      stop()
    } else {
      start((finalText) => {
        onTextChange(finalText)
      })
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
      {/* Mic button */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Pulse rings */}
        {isListening && (
          <>
            {[1, 2, 3].map(i => (
              <div key={i} style={{
                position: 'absolute',
                width: '80px', height: '80px',
                borderRadius: '50%',
                border: '1.5px solid var(--accent)',
                animation: `pulse-ring 2s ease-out ${i * 0.4}s infinite`,
                opacity: 0,
              }} />
            ))}
          </>
        )}

        <button
          onClick={handleToggle}
          disabled={isUnsupported}
          style={{
            width: '72px', height: '72px', borderRadius: '50%',
            border: isListening ? '2px solid var(--accent)' : '2px solid var(--border2)',
            background: isListening ? 'var(--accent-glow)' : 'var(--surface2)',
            cursor: isUnsupported ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.8rem',
            transition: 'all 0.3s',
            animation: isListening ? 'breath 2.5s ease-in-out infinite' : 'none',
            boxShadow: isListening ? `0 0 30px rgba(125,211,252,0.25)` : 'none',
          }}
        >
          {isListening ? '⏹' : '🎙'}
        </button>
      </div>

      {/* Status text */}
      <div style={{ textAlign: 'center' }}>
        {isUnsupported ? (
          <p style={{ color: 'var(--anger)', fontSize: '0.85rem' }}>
            Chrome 브라우저에서 음성 인식을 지원합니다
          </p>
        ) : isListening ? (
          <div>
            <p style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 500 }}>
              듣고 있어요 — 말씀해주세요
            </p>
            {interimText && (
              <p style={{ color: 'var(--text3)', fontSize: '0.8rem', marginTop: '6px', fontStyle: 'italic', maxWidth: '300px' }}>
                "{interimText}..."
              </p>
            )}
          </div>
        ) : (
          <p style={{ color: 'var(--text3)', fontSize: '0.85rem' }}>
            {currentText ? '계속 녹음하거나 직접 편집하세요' : '버튼을 눌러 오늘 하루를 말해보세요'}
          </p>
        )}

        {error && (
          <p style={{ color: 'var(--anger)', fontSize: '0.8rem', marginTop: '8px' }}>
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
