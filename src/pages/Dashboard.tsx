import { useState } from 'react'
import { Map, Layers, Search, Navigation, Download, Ruler, Circle } from 'lucide-react'
import { useMapStore } from '@/store/mapStore'
import MapComponent from '@/components/MapComponent'
import Button from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import Input from '@/components/ui/Input'

export default function Dashboard() {
  const { currentLayer, setCurrentLayer, setSearchResults, center, zoom } = useMapStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const [searchError, setSearchError] = useState<string | null>(null)

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setSearching(true)
    setSearchError(null)

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(searchQuery)}`,
        {
          headers: {
            'Accept-Language': 'en',
          },
        }
      )

      if (!response.ok) throw new Error('Geocoding failed')

      const results: Array<{ display_name: string; lat: string; lon: string }> = await response.json()

      if (results.length === 0) {
        setSearchError('Lokasi tidak ditemukan')
        return
      }

      const top = results[0]
      const lat = parseFloat(top.lat)
      const lng = parseFloat(top.lon)

      setSearchResults([{
        address: searchQuery,
        lat,
        lng,
        display_name: top.display_name,
      }])

      // Pusatkan peta ke hasil pertama
      useMapStore.getState().setCenter([lat, lng])
      useMapStore.getState().setZoom(14)
    } catch (error) {
      console.error('Search error:', error)
      // Fallback sederhana: gunakan mock koordinat Jakarta agar tetap ada respon
      setSearchResults([{
        address: searchQuery,
        lat: -6.2088,
        lng: 106.8456,
        display_name: `${searchQuery} (fallback, Jakarta)`,
      }])
      useMapStore.getState().setCenter([-6.2088, 106.8456])
      useMapStore.getState().setZoom(12)
      setSearchError('Gagal mencari lokasi, ditampilkan fallback')
    } finally {
      setSearching(false)
    }
  }

  const handleGeolocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords
          useMapStore.getState().setCenter([latitude, longitude])
          useMapStore.getState().setZoom(15)
        },
        (error) => {
          console.error('Geolocation error:', error)
          alert('Unable to retrieve your location')
        }
      )
    } else {
      alert('Geolocation is not supported by your browser')
    }
  }

  const handleExportMap = () => {
    // Export map functionality would go here
    alert('Map export functionality coming soon!')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Map Dashboard</h1>
        <p className="text-slate-600">Interactive mapping and spatial analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Map Area */}
        <div className="lg:col-span-3">
          <Card className="h-[600px] p-4">
            <MapComponent />
          </Card>
        </div>

        {/* Controls Sidebar */}
        <div className="space-y-4">
          {/* Layer Control */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Layers className="h-5 w-5" />
                Map Layers
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant={currentLayer === 'street' ? 'default' : 'outline'}
                className="w-full justify-start"
                onClick={() => setCurrentLayer('street')}
              >
                Street Map
              </Button>
              <Button
                variant={currentLayer === 'satellite' ? 'default' : 'outline'}
                className="w-full justify-start"
                onClick={() => setCurrentLayer('satellite')}
              >
                Satellite
              </Button>
              <Button
                variant={currentLayer === 'terrain' ? 'default' : 'outline'}
                className="w-full justify-start"
                onClick={() => setCurrentLayer('terrain')}
              >
                Terrain
              </Button>
            </CardContent>
          </Card>

          {/* Search */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Search className="h-5 w-5" />
                Search Location
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex gap-2">
                <Input
                  placeholder="Search address..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
              <Button onClick={handleSearch} className="w-full" size="sm" disabled={searching}>
                {searching ? 'Searching...' : 'Search'}
              </Button>
              {searchError && (
                <p className="text-sm text-red-600">{searchError}</p>
              )}
              <Button
                variant="outline"
                onClick={handleGeolocation}
                className="w-full"
                size="sm"
              >
                <Navigation className="mr-2 h-4 w-4" />
                My Location
              </Button>
            </CardContent>
          </Card>

          {/* Tools */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                Tools
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Ruler className="mr-2 h-4 w-4" />
                Measure Distance
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Circle className="mr-2 h-4 w-4" />
                Measure Area
              </Button>
              <Button variant="outline" className="w-full justify-start" size="sm">
                <Download className="mr-2 h-4 w-4" />
                Export Map
              </Button>
            </CardContent>
          </Card>

          {/* Info Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Map Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-600">Zoom Level:</span>
                  <span className="font-medium">{zoom}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Center:</span>
                  <span className="font-mono text-xs">
                    {center[0].toFixed(4)}, {center[1].toFixed(4)}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

