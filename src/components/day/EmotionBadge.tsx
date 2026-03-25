import type { EmotionTag } from '@/types'

const EMOTION_COLORS: Record<EmotionTag, string> = {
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

const EMOTION_EMOJI: Record<EmotionTag, string> = {
  '기쁨': '😊', '설렘': '✨', '감사': '🙏', '평온': '😌',
  '슬픔': '😢', '불안': '😰', '분노': '😤', '피로': '😮‍💨',
  '복잡함': '🌀', '그리움': '💙',
}

interface Props {
  tag: EmotionTag
  intensity?: number
  size?: 'sm' | 'md'
}

export const EmotionBadge = ({ tag, intensity, size = 'md' }: Props) => {
  const color = EMOTION_COLORS[tag] || 'var(--text3)'
  const emoji = EMOTION_EMOJI[tag] || '·'

  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: size === 'sm' ? '4px' : '6px',
      padding: size === 'sm' ? '3px 10px' : '5px 14px',
      borderRadius: '20px',
      border: `1px solid ${color}40`,
      background: `${color}12`,
      fontSize: size === 'sm' ? '0.75rem' : '0.85rem',
      color,
      whiteSpace: 'nowrap',
    }}>
      <span>{emoji}</span>
      <span>{tag}</span>
      {intensity !== undefined && (
        <span style={{ opacity: 0.6, fontSize: '0.7rem' }}>{intensity}</span>
      )}
    </div>
  )
}
