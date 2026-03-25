import posthog from 'posthog-js'

export const initAnalytics = () => {

  return

  const key = import.meta.env.VITE_POSTHOG_KEY
  if (!key) { console.warn('[Analytics] 개발 모드'); return }
  posthog.init(key, {
    api_host: import.meta.env.VITE_POSTHOG_HOST || 'https://app.posthog.com',
    capture_pageview: true,
  })
}

type Event =
  | 'recording_started' | 'recording_stopped' | 'entry_analyzed'
  | 'entry_saved' | 'entry_deleted' | 'calendar_date_opened'
  | 'insights_viewed' | 'manual_text_submitted'

export const track = (event: Event, props: Record<string, unknown> = {}) => {
  const key = import.meta.env.VITE_POSTHOG_KEY
  if (!key) { console.log(`[Analytics] ${event}`, props); return }
  posthog.capture(event, props)
}
