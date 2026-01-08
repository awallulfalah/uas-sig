import { create } from 'zustand'

interface UIState {
  sidebarOpen: boolean
  darkMode: boolean
  theme: 'light' | 'dark'
  
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  toggleDarkMode: () => void
  setTheme: (theme: 'light' | 'dark') => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  darkMode: false,
  theme: 'light',

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleDarkMode: () => set((state) => {
    const newTheme = state.darkMode ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', !state.darkMode)
    return { darkMode: !state.darkMode, theme: newTheme }
  }),
  setTheme: (theme) => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    set({ theme, darkMode: theme === 'dark' })
  },
}))






