import { Settings as SettingsIcon, Moon, Sun, Globe, Map } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { useUIStore } from '@/store/uiStore'
import { useMapStore } from '@/store/mapStore'

export default function Settings() {
  const { darkMode, toggleDarkMode, theme, setTheme } = useUIStore()
  const { center, zoom, setCenter, setZoom } = useMapStore()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-600">Manage your application preferences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Appearance Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {darkMode ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
              Appearance
            </CardTitle>
            <CardDescription>Customize the look and feel of the application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-slate-600">Toggle dark mode theme</p>
              </div>
              <Button
                variant={darkMode ? 'default' : 'outline'}
                onClick={toggleDarkMode}
              >
                {darkMode ? 'Dark' : 'Light'}
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Theme</p>
                <p className="text-sm text-slate-600">Current: {theme}</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={theme === 'light' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTheme('light')}
                >
                  Light
                </Button>
                <Button
                  variant={theme === 'dark' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setTheme('dark')}
                >
                  Dark
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Map Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Map className="h-5 w-5" />
              Map Settings
            </CardTitle>
            <CardDescription>Configure default map preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">Default Center (Latitude)</label>
              <input
                type="number"
                value={center[0]}
                onChange={(e) => setCenter([parseFloat(e.target.value) || 0, center[1]])}
                className="w-full rounded-md border border-slate-300 px-3 py-2"
                step="0.0001"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Default Center (Longitude)</label>
              <input
                type="number"
                value={center[1]}
                onChange={(e) => setCenter([center[0], parseFloat(e.target.value) || 0])}
                className="w-full rounded-md border border-slate-300 px-3 py-2"
                step="0.0001"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium">Default Zoom Level</label>
              <input
                type="number"
                value={zoom}
                onChange={(e) => setZoom(parseInt(e.target.value) || 10)}
                className="w-full rounded-md border border-slate-300 px-3 py-2"
                min="1"
                max="18"
              />
            </div>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                setCenter([-6.2088, 106.8456]) // Reset to Jakarta
                setZoom(10)
              }}
            >
              Reset to Default (Jakarta)
            </Button>
          </CardContent>
        </Card>

        {/* General Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <SettingsIcon className="h-5 w-5" />
              General
            </CardTitle>
            <CardDescription>General application settings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Language</p>
                <p className="text-sm text-slate-600">Application language</p>
              </div>
              <select className="rounded-md border border-slate-300 px-3 py-2">
                <option>English</option>
                <option>Bahasa Indonesia</option>
              </select>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Units</p>
                <p className="text-sm text-slate-600">Measurement units</p>
              </div>
              <select className="rounded-md border border-slate-300 px-3 py-2">
                <option>Metric (km, m)</option>
                <option>Imperial (mi, ft)</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Data Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Data & Privacy
            </CardTitle>
            <CardDescription>Manage your data preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Auto-save</p>
                <p className="text-sm text-slate-600">Automatically save changes</p>
              </div>
              <input type="checkbox" defaultChecked className="h-4 w-4" />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Cache Data</p>
                <p className="text-sm text-slate-600">Store data locally for offline use</p>
              </div>
              <input type="checkbox" defaultChecked className="h-4 w-4" />
            </div>
            <Button variant="outline" className="w-full">
              Clear Cache
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* About Section */}
      <Card>
        <CardHeader>
          <CardTitle>About</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p><strong>Version:</strong> 1.0.0</p>
            <p><strong>Build:</strong> Production</p>
            <p className="text-slate-600">
              Geographic Information System Web Application built with React, TypeScript, and Leaflet.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}






