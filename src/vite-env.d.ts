/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GEMINI_API_KEY: string
  readonly VITE_POSTHOG_KEY: string
  readonly VITE_POSTHOG_HOST: string
  readonly VITE_CHANNEL_TALK_PLUGIN_KEY: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

type ChannelIOFunction = ((...args: unknown[]) => void) & {
  q: unknown[]
  c: (args: unknown[]) => void
}

interface Window {
  SpeechRecognition: typeof SpeechRecognitionEvent extends never
    ? never
    : new () => SpeechRecognition
  webkitSpeechRecognition: new () => SpeechRecognition
  ChannelIO?: ChannelIOFunction
  ChannelIOInitialized?: boolean
}