import { FeatureCollection } from 'geojson'

// Indonesian cities (points)
export const citiesData: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Jakarta', population: 10560000, type: 'city' },
      geometry: {
        type: 'Point',
        coordinates: [106.8456, -6.2088],
      },
    },
    {
      type: 'Feature',
      properties: { name: 'Surabaya', population: 3000000, type: 'city' },
      geometry: {
        type: 'Point',
        coordinates: [112.7521, -7.2575],
      },
    },
    {
      type: 'Feature',
      properties: { name: 'Bandung', population: 2500000, type: 'city' },
      geometry: {
        type: 'Point',
        coordinates: [107.6191, -6.9175],
      },
    },
    {
      type: 'Feature',
      properties: { name: 'Medan', population: 2200000, type: 'city' },
      geometry: {
        type: 'Point',
        coordinates: [98.6722, 3.5952],
      },
    },
    {
      type: 'Feature',
      properties: { name: 'Semarang', population: 1800000, type: 'city' },
      geometry: {
        type: 'Point',
        coordinates: [110.4203, -6.9667],
      },
    },
  ],
}

// Sample roads (lines)
export const roadsData: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Jalan Tol Jakarta-Bandung', type: 'highway' },
      geometry: {
        type: 'LineString',
        coordinates: [
          [106.8456, -6.2088],
          [106.9, -6.3],
          [107.0, -6.5],
          [107.2, -6.7],
          [107.6191, -6.9175],
        ],
      },
    },
  ],
}

// Sample administrative boundaries (polygons)
export const boundariesData: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Jakarta Province', type: 'province' },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [106.7, -6.4],
          [107.0, -6.4],
          [107.0, -6.0],
          [106.7, -6.0],
          [106.7, -6.4],
        ]],
      },
    },
  ],
}

// Points of Interest
export const poiData: FeatureCollection = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { name: 'Monas', type: 'landmark', category: 'monument' },
      geometry: {
        type: 'Point',
        coordinates: [106.8272, -6.1751],
      },
    },
    {
      type: 'Feature',
      properties: { name: 'Borobudur', type: 'landmark', category: 'temple' },
      geometry: {
        type: 'Point',
        coordinates: [110.2039, -7.6080],
      },
    },
  ],
}






