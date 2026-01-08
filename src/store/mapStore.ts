import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { MapLayer, DrawingFeature, GeocodeResult } from '@/types'

interface MapState {
  layers: MapLayer[]
  drawings: DrawingFeature[]
  selectedFeature: DrawingFeature | null
  center: [number, number]
  zoom: number
  currentLayer: string
  searchResults: GeocodeResult[]
  
  // Actions
  addLayer: (layer: MapLayer) => void
  removeLayer: (id: string) => void
  toggleLayer: (id: string) => void
  updateLayerOpacity: (id: string, opacity: number) => void
  addDrawing: (drawing: DrawingFeature) => void
  removeDrawing: (id: string) => void
  setSelectedFeature: (feature: DrawingFeature | null) => void
  setCenter: (center: [number, number]) => void
  setZoom: (zoom: number) => void
  setCurrentLayer: (layer: string) => void
  setSearchResults: (results: GeocodeResult[]) => void
}

export const useMapStore = create<MapState>()(
  persist(
    (set) => ({
      layers: [],
      drawings: [],
      selectedFeature: null,
      center: [-6.2088, 106.8456], // Jakarta, Indonesia
      zoom: 10,
      currentLayer: 'street',
      searchResults: [],

      addLayer: (layer) => set((state) => ({ layers: [...state.layers, layer] })),
      removeLayer: (id) => set((state) => ({ layers: state.layers.filter((l) => l.id !== id) })),
      toggleLayer: (id) => set((state) => ({
        layers: state.layers.map((l) => l.id === id ? { ...l, visible: !l.visible } : l)
      })),
      updateLayerOpacity: (id, opacity) => set((state) => ({
        layers: state.layers.map((l) => l.id === id ? { ...l, opacity } : l)
      })),
      addDrawing: (drawing) => set((state) => ({ drawings: [...state.drawings, drawing] })),
      removeDrawing: (id) => set((state) => ({ drawings: state.drawings.filter((d) => d.id !== id) })),
      setSelectedFeature: (feature) => set({ selectedFeature: feature }),
      setCenter: (center) => set({ center }),
      setZoom: (zoom) => set({ zoom }),
      setCurrentLayer: (layer) => set({ currentLayer: layer }),
      setSearchResults: (results) => set({ searchResults: results }),
    }),
    {
      name: 'map-store',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        layers: state.layers,
        drawings: state.drawings,
        center: state.center,
        zoom: state.zoom,
        currentLayer: state.currentLayer,
      }),
    }
  )
)






