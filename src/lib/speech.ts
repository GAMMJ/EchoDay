export type SpeechStatus = 'idle' | 'listening' | 'processing' | 'error' | 'unsupported'

// SpeechRecognition 전역 타입 선언
declare global {
  interface Window {
    SpeechRecognition: new () => SpeechRecognition
    webkitSpeechRecognition: new () => SpeechRecognition
  }

  interface SpeechRecognition extends EventTarget {
    lang: string
    continuous: boolean
    interimResults: boolean
    maxAlternatives: number
    onresult: ((e: SpeechRecognitionEvent) => void) | null
    onend: (() => void) | null
    onerror: ((e: SpeechRecognitionErrorEvent) => void) | null
    start(): void
    stop(): void
  }

  interface SpeechRecognitionEvent extends Event {
    resultIndex: number
    results: SpeechRecognitionResultList
  }

  interface SpeechRecognitionErrorEvent extends Event {
    error: string
  }
}

export const isSpeechSupported = (): boolean => {
  return 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window
}

type SpeechCallback = {
  onResult: (transcript: string, isFinal: boolean) => void
  onEnd: () => void
  onError: (err: string) => void
}

let recognition: SpeechRecognition | null = null

export const startListening = (callbacks: SpeechCallback): void => {
  if (!isSpeechSupported()) {
    callbacks.onError('이 브라우저는 음성 인식을 지원하지 않습니다. Chrome을 사용해주세요.')
    return
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition
  const rec = new SR()

  rec.lang = 'ko-KR'
  rec.continuous = true
  rec.interimResults = true
  rec.maxAlternatives = 1

  rec.onresult = (e: SpeechRecognitionEvent) => {
    let interim = ''
    let final = ''
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0].transcript
      if (e.results[i].isFinal) final += t
      else interim += t
    }
    if (final) callbacks.onResult(final, true)
    else if (interim) callbacks.onResult(interim, false)
  }

  rec.onend = () => callbacks.onEnd()
  rec.onerror = (e: SpeechRecognitionErrorEvent) => {
    const messages: Record<string, string> = {
      'no-speech': '음성이 감지되지 않았어요. 다시 시도해주세요.',
      'audio-capture': '마이크를 찾을 수 없어요.',
      'not-allowed': '마이크 권한이 필요합니다. 브라우저 설정에서 허용해주세요.',
      'network': '네트워크 오류가 발생했어요.',
    }
    callbacks.onError(messages[e.error] || `음성 인식 오류: ${e.error}`)
  }

  rec.start()
  recognition = rec
}

export const stopListening = (): void => {
  recognition?.stop()
  recognition = null
}