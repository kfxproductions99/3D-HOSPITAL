import { create } from 'zustand'

export type MotionPref = 'auto' | 'full' | 'reduced'
export type ThemePref = 'light' | 'dark'

interface PrefsState {
  motion: MotionPref
  theme: ThemePref
  setMotion: (m: MotionPref) => void
  setTheme: (t: ThemePref) => void
  toggleTheme: () => void
}

const MOTION_KEY = 'sahara-motion'
const THEME_KEY = 'sahara-theme'

const readMotion = (): MotionPref => {
  try {
    const v = localStorage.getItem(MOTION_KEY)
    return v === 'full' || v === 'reduced' ? v : 'auto'
  } catch {
    return 'auto'
  }
}

const readTheme = (): ThemePref => {
  try {
    const v = localStorage.getItem(THEME_KEY)
    if (v === 'dark' || v === 'light') return v
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
  } catch { /* storage optional */ }
  return 'light'
}

const applyTheme = (theme: ThemePref) => {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme)
  }
}

export const usePrefs = create<PrefsState>((set, get) => ({
  motion: readMotion(),
  theme: readTheme(),
  setMotion: (motion) => {
    try { localStorage.setItem(MOTION_KEY, motion) } catch { /* storage optional */ }
    set({ motion })
  },
  setTheme: (theme) => {
    try { localStorage.setItem(THEME_KEY, theme) } catch { /* storage optional */ }
    applyTheme(theme)
    set({ theme })
  },
  toggleTheme: () => {
    const next: ThemePref = get().theme === 'dark' ? 'light' : 'dark'
    try { localStorage.setItem(THEME_KEY, next) } catch { /* storage optional */ }
    applyTheme(next)
    set({ theme: next })
  },
}))
