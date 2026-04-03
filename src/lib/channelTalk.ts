export function initChannelTalk() {
  const pluginKey = import.meta.env.VITE_CHANNEL_TALK_PLUGIN_KEY

  if (!pluginKey) {
    console.warn('[ChannelTalk] VITE_CHANNEL_TALK_PLUGIN_KEY 미설정 — 채널톡 비활성화')
    return
  }

  if (window.ChannelIO) {
    console.error('ChannelIO script included twice.')
    return
  }

  const ch = ((...args: unknown[]) => { ch.c(args) }) as typeof window.ChannelIO
  ch.q = []
  ch.c = (args) => { ch.q.push(args) }
  window.ChannelIO = ch

  function loadScript() {
    if (window.ChannelIOInitialized) return
    window.ChannelIOInitialized = true

    const s = document.createElement('script')
    s.type = 'text/javascript'
    s.async = true
    s.src = 'https://cdn.channel.io/plugin/ch-plugin-web.js'

    const x = document.getElementsByTagName('script')[0]
    if (x.parentNode) x.parentNode.insertBefore(s, x)
  }

  if (document.readyState === 'complete') {
    loadScript()
  } else {
    window.addEventListener('DOMContentLoaded', loadScript)
    window.addEventListener('load', loadScript)
  }

  window.ChannelIO('boot', { pluginKey })
}
