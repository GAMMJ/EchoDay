export type EmotionTag =
  | '기쁨' | '설렘' | '감사' | '평온'
  | '슬픔' | '불안' | '분노' | '피로'
  | '복잡함' | '그리움'

export type RelationChange = '긍정' | '부정' | '중립' | '새로운만남' | '갈등' | '화해'

export interface TimelineEvent {
  time: string       // "오전 9시", "점심", "저녁" 등
  event: string
  emotion?: EmotionTag
}

export interface RelationEntry {
  name: string
  change: RelationChange
  note: string
}

export interface EmotionEntry {
  tag: EmotionTag
  intensity: number  // 1-10
}

export interface RibbonInfo {
  color: string
  reason: string
  type: 'joy' | 'sadness' | 'anger' | 'anxiety' | 'relation' | 'highlight' | 'calm'
}

export interface DayEntry {
  date: string           // "YYYY-MM-DD"
  rawText: string        // 사용자가 말한/입력한 원문
  summary: string        // 한 줄 요약
  timeline: TimelineEvent[]
  emotions: EmotionEntry[]
  relations: RelationEntry[]
  highlights: string[]   // 중요 이벤트들
  ribbon: RibbonInfo | null
  createdAt: string
  updatedAt: string
}
