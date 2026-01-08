import { useEffect, useRef } from 'react'
import { MapContainer, TileLayer, GeoJSON, Marker, Popup, useMap, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet-draw'
import { useMapStore } from '@/store/mapStore'
import { citiesData, roadsData, boundariesData, poiData } from '@/data/mockData'

// Fix for default marker icons in React Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

// Component to sync map view to store ONLY when user manually interacts
// MapContainer will handle center/zoom from props automatically
// We only update store when user drags/zooms, with debounce to prevent loops
function MapSync() {
  const { center: storeCenter, zoom: storeZoom, setCenter, setZoom } = useMapStore()
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  
  useMapEvents({
    moveend: (e) => {
      const newCenter = e.target.getCenter()
      const newCenterArray: [number, number] = [newCenter.lat, newCenter.lng]
      
      // Only update if change is significant (user interaction, not prop update)
      const centerChanged = 
        !storeCenter ||
        Math.abs(newCenterArray[0] - storeCenter[0]) > 0.0001 ||
        Math.abs(newCenterArray[1] - storeCenter[1]) > 0.0001
      
      if (centerChanged) {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
        timeoutRef.current = setTimeout(() => {
          setCenter(newCenterArray)
        }, 200)
      }
    },
    zoomend: (e) => {
      const newZoom = e.target.getZoom()
      
      // Only update if zoom actually changed
      if (newZoom !== storeZoom) {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current)
        }
        timeoutRef.current = setTimeout(() => {
          setZoom(newZoom)
        }, 200)
      }
    },
  })

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return null
}

function DrawControl() {
  const map = useMap()
  const drawRef = useRef<L.Control.Draw | null>(null)
  const featureGroupRef = useRef<L.FeatureGroup | null>(null)

  useEffect(() => {
    if (!drawRef.current) {
      // Single feature group to keep drawn shapes visible/editable
      const featureGroup = new L.FeatureGroup()
      featureGroupRef.current = featureGroup
      map.addLayer(featureGroup)

      const drawControl = new L.Control.Draw({
        position: 'topright',
        draw: {
          polygon: {
            allowIntersection: false,
            showArea: true,
          },
          polyline: true,
          circle: true,
          rectangle: true,
          marker: true,
          circlemarker: false,
        },
        edit: {
          featureGroup,
          remove: true,
        },
      })

      drawRef.current = drawControl
      map.addControl(drawControl)

      map.on(L.Draw.Event.CREATED, (e: any) => {
        const layer = e.layer
        const feature = layer.toGeoJSON()
        // Keep drawn layer on map so it doesn't disappear
        featureGroup.addLayer(layer)
        console.log('Feature created:', feature)
      })
    }

    return () => {
      if (drawRef.current) {
        map.removeControl(drawRef.current)
        drawRef.current = null
      }
      if (featureGroupRef.current) {
        map.removeLayer(featureGroupRef.current)
        featureGroupRef.current = null
      }
    }
  }, [map])

  return null
}

export default function MapComponent() {
  const { center, zoom, currentLayer, layers } = useMapStore()

  const getTileLayerUrl = () => {
    switch (currentLayer) {
      case 'satellite':
        return 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
      case 'terrain':
        return 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png'
      default:
        return 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
    }
  }

  return (
    <div className="h-full w-full rounded-lg overflow-hidden border border-slate-200">
      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        <MapSync />
        <DrawControl />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url={getTileLayerUrl()}
        />
        
        {/* Cities */}
        {citiesData.features.map((feature, index) => {
          if (feature.geometry.type === 'Point') {
            const [lng, lat] = feature.geometry.coordinates
            return (
              <Marker key={`city-${index}`} position={[lat, lng]}>
                <Popup>
                  <div>
                    <h3 className="font-semibold">{feature.properties.name}</h3>
                    <p className="text-sm text-slate-600">
                      Population: {feature.properties.population?.toLocaleString()}
                    </p>
                  </div>
                </Popup>
              </Marker>
            )
          }
          return null
        })}

        {/* Roads */}
        <GeoJSON
          data={roadsData}
          style={{ color: '#ef4444', weight: 3 }}
          onEachFeature={(feature, layer) => {
            if (feature.properties.name) {
              layer.bindPopup(`<strong>${feature.properties.name}</strong>`)
            }
          }}
        />

        {/* Boundaries */}
        <GeoJSON
          data={boundariesData}
          style={{ color: '#3b82f6', weight: 2, fillOpacity: 0.1 }}
          onEachFeature={(feature, layer) => {
            if (feature.properties.name) {
              layer.bindPopup(`<strong>${feature.properties.name}</strong>`)
            }
          }}
        />

        {/* POIs */}
        {poiData.features.map((feature, index) => {
          if (feature.geometry.type === 'Point') {
            const [lng, lat] = feature.geometry.coordinates
            return (
              <Marker key={`poi-${index}`} position={[lat, lng]}>
                <Popup>
                  <div>
                    <h3 className="font-semibold">{feature.properties.name}</h3>
                    <p className="text-sm text-slate-600">{feature.properties.category}</p>
                  </div>
                </Popup>
              </Marker>
            )
          }
          return null
        })}

        {/* User uploaded / dynamic layers */}
        {layers
          .filter((layer) => layer.visible && layer.data)
          .map((layer, idx) => (
            <GeoJSON
              key={layer.id}
              data={layer.data!}
              style={{
                color: ['#0ea5e9', '#22c55e', '#a855f7', '#f97316', '#ef4444'][idx % 5],
                weight: 2,
                fillOpacity: 0.2,
              }}
              onEachFeature={(feature, l) => {
                if (feature.properties?.name) {
                  l.bindPopup(`<strong>${feature.properties.name}</strong>`)
                }
              }}
            />
          ))}
      </MapContainer>
    </div>
  )
}

