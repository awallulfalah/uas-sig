import { Feature, FeatureCollection, Geometry } from 'geojson'

export interface MapLayer {
  id: string
  name: string
  type: 'tile' | 'geojson' | 'marker'
  url?: string
  data?: FeatureCollection
  visible: boolean
  opacity: number
}

export interface MapMarker {
  id: string
  position: [number, number]
  popup?: string
  icon?: string
}

export interface DrawingFeature {
  id: string
  type: 'polygon' | 'polyline' | 'circle' | 'marker'
  geometry: Geometry
  properties: Record<string, any>
}

export interface GeocodeResult {
  address: string
  lat: number
  lng: number
  display_name?: string
}

export interface SpatialAnalysisResult {
  type: 'buffer' | 'proximity' | 'overlay' | 'heatmap'
  data: FeatureCollection
  metadata?: Record<string, any>
}

export interface ChartData {
  name: string
  value: number
  [key: string]: any
}






