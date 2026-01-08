import { useState, useRef } from 'react'
import { Upload, Download, Edit, Trash2, Plus, FileUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import type { FeatureCollection, Feature } from 'geojson'
import { useMapStore } from '@/store/mapStore'

interface DataItem {
  id: string
  name: string
  type: string
  features: number
  size: string
  uploaded: string
}

const mockData: DataItem[] = [
  {
    id: '1',
    name: 'Indonesian Cities',
    type: 'GeoJSON',
    features: 5,
    size: '12 KB',
    uploaded: '2024-01-15',
  },
  {
    id: '2',
    name: 'Road Network',
    type: 'GeoJSON',
    features: 1,
    size: '8 KB',
    uploaded: '2024-01-14',
  },
  {
    id: '3',
    name: 'Provincial Boundaries',
    type: 'GeoJSON',
    features: 1,
    size: '15 KB',
    uploaded: '2024-01-13',
  },
]

export default function DataManagement() {
  const [data, setData] = useState<DataItem[]>(() => {
    const stored = localStorage.getItem('data-management')
    if (stored) {
      try {
        return JSON.parse(stored) as DataItem[]
      } catch {
        return mockData
      }
    }
    return mockData
  })
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [uploadMessage, setUploadMessage] = useState<string | null>(null)
  const uploadInputRef = useRef<HTMLInputElement | null>(null)
  const dropzoneInputRef = useRef<HTMLInputElement | null>(null)
  const addLayer = useMapStore((s) => s.addLayer)
  const removeLayer = useMapStore((s) => s.removeLayer)
  const layers = useMapStore((s) => s.layers)

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    const newItems: DataItem[] = []
    const unsupported: string[] = []
    const layersToAdd: { id: string; name: string; data: FeatureCollection }[] = []

    // Group files by basename for shapefile components
    const shapefileGroups: Record<
      string,
      { shp?: File; dbf?: File; shx?: File; prj?: File; files: File[] }
    > = {}

    const readFileAsText = (file: File) =>
      new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(reader.result as string)
        reader.onerror = () => reject(reader.error)
        reader.readAsText(file)
      })

    const getFeatureCount = (geojson: FeatureCollection | Feature) => {
      if (geojson.type === 'FeatureCollection') {
        return geojson.features?.length ?? 0
      }
      if (geojson.type === 'Feature') return 1
      return 0
    }

    const formatSize = (size: number) => {
      if (size >= 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} MB`
      if (size >= 1024) return `${(size / 1024).toFixed(1)} KB`
      return `${size} B`
    }

    const toFeatureCollection = (geojson: FeatureCollection | Feature) => {
      if (geojson.type === 'FeatureCollection') return geojson
      return {
        type: 'FeatureCollection',
        features: [geojson],
      } satisfies FeatureCollection
    }

    const parseShapefileZip = async (file: File) => {
      const { parseZip } = await import('shpjs')
      const arrayBuffer = await file.arrayBuffer()
      const result = await parseZip(arrayBuffer)
      // shpjs may return an array if multiple layers are present
      if (Array.isArray(result)) {
        const features = result.flatMap((fc) => ('features' in fc ? fc.features : []))
        return { type: 'FeatureCollection', features } as FeatureCollection
      }
      return result as FeatureCollection
    }

    const parseShapefileRaw = async (shpFile: File, dbfFile?: File) => {
      const { parseShp } = await import('shpjs')
      const shpBuffer = await shpFile.arrayBuffer()
      const dbfBuffer = dbfFile ? await dbfFile.arrayBuffer() : undefined
      const result = await parseShp(shpBuffer, dbfBuffer)
      if (Array.isArray(result)) {
        const features = result.flatMap((fc) => ('features' in fc ? fc.features : []))
        return { type: 'FeatureCollection', features } as FeatureCollection
      }
      return result as FeatureCollection
    }

    for (const file of Array.from(files)) {
      const ext = file.name.toLowerCase().split('.').pop() || ''
      const base = file.name.replace(/\.[^.]+$/, '')

      try {
        if (ext === 'geojson' || ext === 'json') {
          const text = await readFileAsText(file)
          const parsed = JSON.parse(text) as FeatureCollection | Feature
          const fc = toFeatureCollection(parsed)

          const id = `${Date.now()}-${file.name}`
          const name = file.name.replace(/\.(geojson|json)$/i, '')
          newItems.push({
            id,
            name,
            type: ext === 'geojson' ? 'GeoJSON' : 'JSON',
            features: getFeatureCount(fc),
            size: formatSize(file.size),
            uploaded: new Date().toISOString().split('T')[0],
          })
          layersToAdd.push({
            id,
            name,
            data: fc,
          })
          continue
        }

        if (ext === 'zip') {
          const shapefile = await parseShapefileZip(file)
          const layerId = `${Date.now()}-${file.name}`
          const layerName = file.name.replace(/\.zip$/i, '')
          newItems.push({
            id: layerId,
            name: layerName,
            type: 'Shapefile',
            features: getFeatureCount(shapefile),
            size: formatSize(file.size),
            uploaded: new Date().toISOString().split('T')[0],
          })
          layersToAdd.push({
            id: layerId,
            name: layerName,
            data: toFeatureCollection(shapefile),
          })
          continue
        }

        if (ext === 'shp' || ext === 'dbf' || ext === 'shx' || ext === 'prj') {
          if (!shapefileGroups[base]) {
            shapefileGroups[base] = { files: [] }
          }
          shapefileGroups[base].files.push(file)
          if (ext === 'shp') shapefileGroups[base].shp = file
          if (ext === 'dbf') shapefileGroups[base].dbf = file
          if (ext === 'shx') shapefileGroups[base].shx = file
          if (ext === 'prj') shapefileGroups[base].prj = file
          continue
        }

        unsupported.push(file.name)
      } catch (error) {
        console.error('Failed to parse file', file.name, error)
        unsupported.push(file.name)
      }
    }

    // Process grouped shapefile components (non-zip)
    for (const [base, group] of Object.entries(shapefileGroups)) {
      if (!group.shp) {
        unsupported.push(...group.files.map((f) => f.name))
        continue
      }

      try {
        const shapefile = await parseShapefileRaw(group.shp, group.dbf)
        const fc = toFeatureCollection(shapefile)
        const featureCount = getFeatureCount(fc)

        if (featureCount === 0) {
          unsupported.push(
            ...group.files.map((f) => f.name),
            `(Lengkapi komponen shapefile: minimal .shp + .dbf, disarankan .shx/.prj, atau unggah sebagai .zip)`
          )
          continue
        }

        const totalSize = group.files.reduce((sum, f) => sum + f.size, 0)
        const layerId = `${Date.now()}-${base}`
        const layerName = base

        newItems.push({
          id: layerId,
          name: layerName,
          type: 'Shapefile',
          features: featureCount,
          size: formatSize(totalSize),
          uploaded: new Date().toISOString().split('T')[0],
        })

        layersToAdd.push({
          id: layerId,
          name: layerName,
          data: fc,
        })
      } catch (error) {
        console.error('Failed to parse shapefile group', group.files.map((f) => f.name).join(', '), error)
        unsupported.push(...group.files.map((f) => f.name))
      }
    }

    if (newItems.length > 0) {
      setData((prev) => {
        const merged = [...prev, ...newItems]
        localStorage.setItem('data-management', JSON.stringify(merged))
        return merged
      })
      setUploadMessage(`Berhasil menambahkan ${newItems.length} file`)

      // Tambahkan ke peta (dashboard) sebagai layer GeoJSON
      layersToAdd.forEach((layer) => {
        // Jangan duplikasi jika id sama
        if (!layers.find((l) => l.id === layer.id)) {
          addLayer({
            id: layer.id,
            name: layer.name,
            type: 'geojson',
            data: layer.data,
            visible: true,
            opacity: 1,
          })
        }
      })
    }

    if (unsupported.length > 0) {
      setUploadMessage(`File tidak didukung/gagal dibaca:\n- ${unsupported.join('\n- ')}`)
    }

    // Reset input so the same file can be chosen lagi if needed
    event.target.value = ''
  }

  const triggerFileDialog = (ref: React.RefObject<HTMLInputElement>) => {
    ref.current?.click()
  }

  const handleDelete = (id: string) => {
    setData((prev) => {
      const next = prev.filter((item) => item.id !== id)
      localStorage.setItem('data-management', JSON.stringify(next))
      return next
    })
    removeLayer(id)
  }

  const handleBatchDelete = () => {
    setData((prev) => {
      const next = prev.filter((item) => !selectedItems.includes(item.id))
      localStorage.setItem('data-management', JSON.stringify(next))
      return next
    })
    selectedItems.forEach((id) => removeLayer(id))
    setSelectedItems([])
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Data Management</h1>
          <p className="text-slate-600">Upload, manage, and export geographic data</p>
        </div>
        <div className="flex gap-2">
          <Button
            className="cursor-pointer"
            onClick={() => triggerFileDialog(uploadInputRef)}
          >
              <Upload className="mr-2 h-4 w-4" />
              Upload Data
            </Button>
            <input
            ref={uploadInputRef}
              type="file"
              className="hidden"
            accept=".geojson,.json,.zip,.shp,.dbf,.shx,.prj"
              multiple
              onChange={handleFileUpload}
            />
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Upload Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileUp className="h-5 w-5" />
            Upload Geographic Data
          </CardTitle>
          <CardDescription>
            Supported formats: GeoJSON (.geojson/.json) dan Shapefile (.zip berisi .shp/.dbf/.shx)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center border-2 border-dashed border-slate-300 rounded-lg p-8">
            <Upload className="h-12 w-12 text-slate-400 mb-4" />
            <p className="text-sm text-slate-600 mb-2">
              Drag and drop files here, or click to browse
            </p>
            <Button
              variant="outline"
              className="cursor-pointer"
              onClick={() => triggerFileDialog(dropzoneInputRef)}
            >
                Browse Files
              </Button>
              <input
              ref={dropzoneInputRef}
                type="file"
                className="hidden"
              accept=".geojson,.json,.zip,.shp,.dbf,.shx,.prj"
                multiple
                onChange={handleFileUpload}
              />
          </div>
          {uploadMessage && (
            <p className="mt-4 whitespace-pre-line text-sm text-slate-600">
              {uploadMessage}
            </p>
          )}
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Data Layers</CardTitle>
              <CardDescription>
                {data.length} layer(s) available
              </CardDescription>
            </div>
            {selectedItems.length > 0 && (
              <Button variant="destructive" onClick={handleBatchDelete}>
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Selected ({selectedItems.length})
              </Button>
            )}
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left p-4">
                    <input
                      type="checkbox"
                      checked={selectedItems.length === data.length}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedItems(data.map((item) => item.id))
                        } else {
                          setSelectedItems([])
                        }
                      }}
                    />
                  </th>
                  <th className="text-left p-4 font-semibold">Name</th>
                  <th className="text-left p-4 font-semibold">Type</th>
                  <th className="text-left p-4 font-semibold">Features</th>
                  <th className="text-left p-4 font-semibold">Size</th>
                  <th className="text-left p-4 font-semibold">Uploaded</th>
                  <th className="text-left p-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item) => (
                  <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50">
                    <td className="p-4">
                      <input
                        type="checkbox"
                        checked={selectedItems.includes(item.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedItems([...selectedItems, item.id])
                          } else {
                            setSelectedItems(selectedItems.filter((id) => id !== item.id))
                          }
                        }}
                      />
                    </td>
                    <td className="p-4 font-medium">{item.name}</td>
                    <td className="p-4 text-slate-600">{item.type}</td>
                    <td className="p-4 text-slate-600">{item.features}</td>
                    <td className="p-4 text-slate-600">{item.size}</td>
                    <td className="p-4 text-slate-600">{item.uploaded}</td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDelete(item.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}






