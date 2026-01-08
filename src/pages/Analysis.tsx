import { useState } from 'react'
import { Circle, Search, Layers, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'

export default function Analysis() {
  const [bufferDistance, setBufferDistance] = useState('1000')
  const [proximityRadius, setProximityRadius] = useState('5000')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Spatial Analysis</h1>
        <p className="text-slate-600">Perform advanced spatial analysis operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Buffer Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Circle className="h-5 w-5" />
              Buffer Analysis
            </CardTitle>
            <CardDescription>
              Create buffer zones around points, lines, or polygons
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">Buffer Distance (meters)</label>
              <Input
                type="number"
                value={bufferDistance}
                onChange={(e) => setBufferDistance(e.target.value)}
                placeholder="Enter distance"
              />
            </div>
            <Button className="w-full">Create Buffer</Button>
          </CardContent>
        </Card>

        {/* Proximity Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              Proximity Analysis
            </CardTitle>
            <CardDescription>
              Find features within a specified radius
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">Search Radius (meters)</label>
              <Input
                type="number"
                value={proximityRadius}
                onChange={(e) => setProximityRadius(e.target.value)}
                placeholder="Enter radius"
              />
            </div>
            <Button className="w-full">Find Nearby Features</Button>
          </CardContent>
        </Card>

        {/* Overlay Analysis */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layers className="h-5 w-5" />
              Overlay Analysis
            </CardTitle>
            <CardDescription>
              Intersect, union, or difference operations on layers
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Button variant="outline" className="w-full">Intersect Layers</Button>
              <Button variant="outline" className="w-full">Union Layers</Button>
              <Button variant="outline" className="w-full">Difference</Button>
            </div>
          </CardContent>
        </Card>

        {/* Heatmap Generation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Heatmap Generation
            </CardTitle>
            <CardDescription>
              Create density visualizations from point data
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div>
                <label className="mb-2 block text-sm font-medium">Radius</label>
                <Input type="number" placeholder="Enter radius" defaultValue="50" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">Intensity</label>
                <Input type="number" placeholder="Enter intensity" defaultValue="0.6" />
              </div>
              <Button className="w-full">Generate Heatmap</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Results Section */}
      <Card>
        <CardHeader>
          <CardTitle>Analysis Results</CardTitle>
          <CardDescription>View and export your analysis results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12 text-slate-500">
            No analysis results yet. Run an analysis to see results here.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

