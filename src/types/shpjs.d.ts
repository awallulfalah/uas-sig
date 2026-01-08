declare module 'shpjs' {
  import { FeatureCollection, GeoJsonObject } from 'geojson'

  export interface Options {
    encoding?: string
  }

  export default function shp(
    source: string | ArrayBuffer | Blob,
    options?: Options
  ): Promise<FeatureCollection | GeoJsonObject | GeoJsonObject[]>

  export function parseZip(
    buffer: ArrayBuffer,
    options?: Options
  ): Promise<FeatureCollection | GeoJsonObject | GeoJsonObject[]>

  export function parseShp(
    buffer: ArrayBuffer,
    options?: Options
  ): Promise<FeatureCollection | GeoJsonObject | GeoJsonObject[]>
}

