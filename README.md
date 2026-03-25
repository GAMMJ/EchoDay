# EchoDay · 기억 저장소

하루를 말하면 AI가 기억으로 — 음성 기반 자동 일기 정리 앱

## 🚀 빠른 시작

```bash
# 1. 의존성 설치
npm install

# 2. 환경변수 설정
copy .env.example .env.local
# .env.local에 Gemini API 키 입력

# 3. 개발 서버
npm run dev
# → http://localhost:5173
```

> **Gemini API 키**: https://aistudio.google.com/app/apikey

---

## 🗺️ 화면 구조

| 경로 | 설명 |
|------|------|
| `/` | 월별 캘린더 — 감정 색깔 띠 표시 |
| `/record/:date` | 음성/텍스트 입력 + AI 분석 |
| `/day/:date` | 하루 상세 (타임라인, 감정, 관계) |
| `/insights` | 감정 트렌드 차트 + 통계 |

## 🎨 감정 색깔 띠

| 색상 | 의미 |
|------|------|
| 🟡 황금 | 기쁨/설렘 |
| 🔵 블루 | 슬픔/그리움 |
| 🔴 레드 | 분노/갈등 |
| 🟣 보라 | 불안/스트레스 |
| 🟢 민트 | 관계 변화 |
| 🟠 오렌지 | 특별한 이벤트 |
| ⬜ 슬레이트 | 평온/무난 |

## 📊 PostHog 이벤트

| 이벤트 | 시점 |
|--------|------|
| `recording_started` | 녹음 시작 |
| `recording_stopped` | 녹음 종료 |
| `entry_analyzed` | AI 분석 요청 |
| `entry_saved` | 기록 저장 완료 |
| `entry_deleted` | 기록 삭제 |
| `calendar_date_opened` | 날짜 클릭 |
| `insights_viewed` | 인사이트 페이지 방문 |

## 🌐 Vercel 배포

```bash
npm i -g vercel
vercel
# 대시보드 > Settings > Environment Variables 에서
# VITE_GEMINI_API_KEY, VITE_POSTHOG_KEY 추가
```

## 📁 구조

```
src/
├── types/index.ts              # 전체 타입 정의
├── lib/
│   ├── gemini.ts               # Gemini AI 분석 API
│   ├── speech.ts               # Web Speech API
│   ├── analytics.ts            # PostHog
│   └── dateUtils.ts            # 날짜 유틸
├── store/entryStore.ts         # Zustand (localStorage persist)
├── hooks/
│   ├── useSpeech.ts            # 음성 인식 훅
│   └── useNotification.ts      # 알림 훅
├── components/
│   ├── layout/Navbar.tsx
│   ├── calendar/CalendarGrid.tsx
│   ├── record/VoiceRecorder.tsx
│   ├── day/EmotionBadge.tsx
│   ├── day/Timeline.tsx
│   ├── day/RelationCard.tsx
│   └── ui/Notification.tsx
└── pages/
    ├── CalendarPage.tsx
    ├── RecordPage.tsx
    ├── DayPage.tsx
    └── InsightsPage.tsx
```
