import { useState, useCallback, useRef } from 'react'
import { startListening, stopListening, isSpeechSupported, type SpeechStatus } from '@/lib/speech'
import { track } from '@/lib/analytics'

export const useSpeech = () => {
  const [status, setStatus] = useState<SpeechStatus>(
    isSpeechSupported() ? 'idle' : 'unsupported'
  )
  const [interimText, setInterimText] = useState('')
  const [error, setError] = useState('')
  const finalTextRef = useRef('')

  const start = useCallback((onFinalUpdate: (text: string) => void) => {
    finalTextRef.current = ''
    setError('')
    setStatus('listening')
    track('recording_started')

    startListening({
      onResult: (transcript, isFinal) => {
        if (isFinal) {
          finalTextRef.current += (finalTextRef.current ? ' ' : '') + transcript
          setInterimText('')
          onFinalUpdate(finalTextRef.current)
        } else {
          setInterimText(transcript)
        }
      },
      onEnd: () => {
        setInterimText('')
        setStatus('idle')
        track('recording_stopped', { length: finalTextRef.current.length })
      },
      onError: (err) => {
        setError(err)
        setStatus('error')
        setInterimText('')
      },
    })
  }, [])

  const stop = useCallback(() => {
    stopListening()
    setStatus('idle')
    setInterimText('')
  }, [])

  const reset = useCallback(() => {
    finalTextRef.current = ''
    setInterimText('')
    setError('')
    setStatus(isSpeechSupported() ? 'idle' : 'unsupported')
  }, [])

  return { status, interimText, error, start, stop, reset }
}
