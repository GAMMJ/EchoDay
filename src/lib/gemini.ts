import type { DayEntry } from '@/types'

const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent'

const SYSTEM_PROMPT = `당신은 사용자의 하루 기록을 분석하는 AI 일기 도우미입니다.
입력된 하루 이야기를 분석해서 아래 JSON 형식으로만 응답하세요.
마크다운 코드블록 없이 순수 JSON만 출력하세요.

감정 태그: 기쁨, 설렘, 감사, 평온, 슬픔, 불안, 분노, 피로, 복잡함, 그리움
관계 change 값: 긍정, 부정, 중립, 새로운만남, 갈등, 화해
ribbon type: joy, sadness, anger, anxiety, relation, highlight, calm

색상 가이드:
- joy: #f59e0b
- sadness: #60a5fa
- anger: #f87171
- anxiety: #a78bfa
- relation: #34d399
- highlight: #fb923c
- calm: #94a3b8`

export const analyzeDay = async (
  text: string,
  date: string
): Promise<Omit<DayEntry, 'date' | 'rawText' | 'createdAt' | 'updatedAt'>> => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY
  if (!apiKey) throw new Error('VITE_GEMINI_API_KEY가 없습니다. .env.local을 확인하세요.')

  const prompt = `날짜: ${date}
하루 기록: ${text}

아래 JSON 형식으로만 응답하세요:
{
  "summary": "오늘 하루 한 줄 요약 (50자 이내)",
  "timeline": [{"time": "오전/오후/저녁 등", "event": "사건 내용", "emotion": "감정태그 또는 null"}],
  "emotions": [{"tag": "감정태그", "intensity": 1~10}],
  "relations": [{"name": "이름", "change": "관계변화", "note": "설명"}],
  "highlights": ["중요 이벤트 (최대 3개)"],
  "ribbon": {"color": "#HEX", "reason": "이유 20자 이내", "type": "타입"}
}`

  const body = JSON.stringify({
    system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 3000,
    },
  })

  let response: Response | null = null
  for (let attempt = 1; attempt <= 3; attempt++) {
    response = await fetch(`${GEMINI_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    })
    if (response.status !== 503) break
    if (attempt < 3) await new Promise(res => setTimeout(res, attempt * 1500))
  }

  if (!response!.ok) {
    if (response!.status === 503) {
      throw new Error('AI 서버가 혼잡해요. 잠시 후 다시 시도해 주세요.')
    }
    if (response!.status === 429) {
      throw new Error('요청이 너무 많아요. 잠시 후 다시 시도해 주세요.')
    }
    throw new Error(`분석 중 오류가 발생했어요. (${response!.status})`)
  }

  const data = await response!.json()
  const content = data.candidates?.[0]?.content?.parts?.[0]?.text || ''

  try {
    let raw = content
    if (raw.startsWith('"')) {
      raw = JSON.parse(raw)
    }
    // 코드블록 제거
    raw = raw.replace(/```json|```/g, '').trim()
    return JSON.parse(raw)
  } catch (e) {
    throw new Error('AI 응답 파싱 실패: ' + content.slice(0, 200))
  }
}