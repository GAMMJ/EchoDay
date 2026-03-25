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
  const key  = import.meta.env.VITE_POSTHOG_KEY
  const host = import.meta.env.VITE_POSTHOG_HOST || 'https://us.i.posthog.com'

  if (!key) {
    console.warn('[Analytics] VITE_POSTHOG_KEY 미설정 — PostHog 비활성화')
    return
  }

  posthog.init(key, {
    api_host: host,

    // 2026-01-30 이후 권장 기본값 적용 (자동 캡처, 히트맵 등)
    defaults: '2026-01-30',

    // 페이지 진입/이탈 자동 수집
    capture_pageview:  true,
    capture_pageleave: true,

    // 세션 녹화: 비밀번호 필드만 마스킹, 나머지는 그대로 녹화
    session_recording: {
      maskAllInputs: false,
      maskInputOptions: { password: true },
    },

    // 개발 환경에서는 PostHog 디버그 모드 켜기
    loaded: (ph) => {
      if (import.meta.env.DEV) ph.debug()
    },
  })

  // ─── 전역 에러 자동 캐치 ───────────────────────────────────────
  // JS 런타임 에러 (ex. TypeError, ReferenceError 등)
  window.addEventListener('error', (e) => {
    posthog.capture('$exception', {
      message:  e.message,
      filename: e.filename,
      lineno:   e.lineno,
      colno:    e.colno,
      stack:    e.error?.stack,
    })
  })

  // 처리되지 않은 Promise reject (ex. async 함수 에러)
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
