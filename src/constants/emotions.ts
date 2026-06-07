import type { EmotionTag, RelationChange } from '@/types'

export const EMOTION_COLORS: Record<EmotionTag, string> = {
  '기쁨':   'var(--joy)',
  '설렘':   'var(--joy)',
  '감사':   'var(--relation)',
  '평온':   'var(--calm)',
  '슬픔':   'var(--sadness)',
  '불안':   'var(--anxiety)',
  '분노':   'var(--anger)',
  '피로':   'var(--calm)',
  '복잡함': 'var(--anxiety)',
  '그리움': 'var(--sadness)',
}

export const EMOTION_EMOJI: Record<EmotionTag, string> = {
  '기쁨':   '😊',
  '설렘':   '✨',
  '감사':   '🙏',
  '평온':   '😌',
  '슬픔':   '😢',
  '불안':   '😰',
  '분노':   '😤',
  '피로':   '😮‍💨',
  '복잡함': '🌀',
  '그리움': '💙',
}

export const CHANGE_STYLE: Record<RelationChange, { color: string; icon: string }> = {
  '긍정':      { color: 'var(--relation)',  icon: '↑' },
  '부정':      { color: 'var(--anger)',     icon: '↓' },
  '중립':      { color: 'var(--calm)',      icon: '→' },
  '새로운만남': { color: 'var(--highlight)', icon: '✦' },
  '갈등':      { color: 'var(--anger)',     icon: '⚡' },
  '화해':      { color: 'var(--relation)',  icon: '♡' },
}
