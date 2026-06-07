import type { EmotionTag } from '@/types'
import { EMOTION_COLORS, EMOTION_EMOJI } from '@/constants/emotions'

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
