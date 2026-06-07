import posthog from 'posthog-js'

// 트래킹할 수 있는 커스텀 이벤트 타입 정의
export type TrackEvent =
  | 'recording_started'
  | 'recording_stopped'
  | 'entry_analyzed'
  | 'entry_saved'
  | 'entry_deleted'
  | 'calendar_date_opened'
  | 'insights_viewed'
  | 'manual_text_submitted'

export const initAnalytics = () => {
  if (!import.meta.env.VITE_POSTHOG_KEY) {
    console.warn('[Analytics] VITE_POSTHOG_KEY 미설정 — PostHog 비활성화')
    return
  }

  // posthog.init()은 PostHogProvider가 담당 — 여기서는 전역 에러만 등록
  window.addEventListener('error', (e) => {
    posthog.capture('$exception', {
      message:  e.message,
      filename: e.filename,
      lineno:   e.lineno,
      colno:    e.colno,
      stack:    e.error?.stack,
    })
  })

  window.addEventListener('unhandledrejection', (e) => {
    posthog.capture('$exception', {
      message: String(e.reason?.message ?? e.reason),
      stack:   e.reason?.stack,
      type:    'unhandledrejection',
    })
  })
}

/** 커스텀 이벤트 트래킹 — 키 없으면 콘솔에만 출력 */
export const track = (event: TrackEvent, props: Record<string, unknown> = {}) => {
  if (!import.meta.env.VITE_POSTHOG_KEY) {
    console.log(`[Analytics Dev] ${event}`, props)
    return
  }
  posthog.capture(event, props)
}
