import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useUIStore } from './store/uiStore'
import LandingPage from './pages/LandingPage'
import Dashboard from './pages/Dashboard'
import Analysis from './pages/Analysis'
import DataManagement from './pages/DataManagement'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Layout from './components/Layout'

function App() {
  const { theme, setTheme } = useUIStore()

  useEffect(() => {
    try {
      // Check for saved theme preference
      const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
      if (savedTheme) {
        setTheme(savedTheme)
      } else {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
        setTheme(prefersDark ? 'dark' : 'light')
      }
    } catch (error) {
      console.error('Error loading theme:', error)
      setTheme('light')
    }
  }, [setTheme])

  useEffect(() => {
    try {
      localStorage.setItem('theme', theme)
    } catch (error) {
      console.error('Error saving theme:', error)
    }
  }, [theme])

  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/data" element={<DataManagement />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App

