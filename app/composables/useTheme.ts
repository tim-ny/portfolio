export type ThemeMode = 'light' | 'dark' | 'system'
export type ResolvedTheme = 'light' | 'dark'

const mode = ref<ThemeMode>('system')
const resolved = ref<ResolvedTheme>('dark')
let media: MediaQueryList | null = null

function resolveTheme(value: ThemeMode): ResolvedTheme {
  if (value === 'system') {
    return media?.matches ? 'dark' : 'light'
  }
  return value
}

function applyTheme() {
  if (!import.meta.client) return
  const theme = resolveTheme(mode.value)
  resolved.value = theme
  const root = document.documentElement
  root.dataset.theme = theme
  root.dataset.themeMode = mode.value
  root.style.colorScheme = theme
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"][data-dynamic]')
    .forEach((meta) => {
      meta.content = theme === 'dark' ? '#082052' : '#F8F0E5'
    })
  document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]').forEach((link) => {
    const sizes = link.getAttribute('sizes')
    if (sizes === '32x32') {
      link.href = `/favicons/favicon-32-${theme}.png`
    } else if (sizes === '16x16') {
      link.href = `/favicons/favicon-16-${theme}.png`
    } else if (sizes === 'any') {
      link.href = `/favicons/favicon-${theme}.ico`
    }
  })
}

function onSystemChange() {
  if (mode.value === 'system') applyTheme()
}

export function useTheme() {
  if (import.meta.client) {
    onMounted(() => {
      const stored = localStorage.getItem('theme') as ThemeMode | null
      if (stored === 'light' || stored === 'dark' || stored === 'system') {
        mode.value = stored
      }
      media = window.matchMedia('(prefers-color-scheme: dark)')
      media.addEventListener('change', onSystemChange)
      applyTheme()
    })

    onBeforeUnmount(() => {
      media?.removeEventListener('change', onSystemChange)
    })
  }

  function setMode(value: ThemeMode) {
    mode.value = value
    if (import.meta.client) {
      localStorage.setItem('theme', value)
      applyTheme()
    }
  }

  return { mode, resolved, setMode }
}
