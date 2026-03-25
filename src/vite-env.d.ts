/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string
  readonly VITE_POSTHOG_KEY: string
  readonly VITE_POSTHOG_HOST: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

interface Window {
  SpeechRecognition: typeof SpeechRecognitionEvent extends never
    ? never
    : new () => SpeechRecognition
  webkitSpeechRecognition: new () => SpeechRecognition
}