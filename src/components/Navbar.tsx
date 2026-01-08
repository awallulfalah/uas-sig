import { Menu, Search, Bell, User, Moon, Sun } from 'lucide-react'
import { useUIStore } from '@/store/uiStore'
import Button from './ui/Button'
import Input from './ui/Input'

export default function Navbar() {
  const { toggleSidebar, darkMode, toggleDarkMode } = useUIStore()

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleSidebar}
            className="lg:hidden"
            aria-label="Toggle sidebar"
          >
            <Menu className="h-5 w-5" />
          </Button>
          <div className="hidden md:flex items-center gap-2">
            <Search className="h-4 w-4 text-slate-400" />
            <Input
              type="search"
              placeholder="Search..."
              className="w-64"
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button variant="ghost" size="sm" aria-label="Notifications">
            <Bell className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="sm" aria-label="User profile">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  )
}






