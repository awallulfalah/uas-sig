import { BarChart3, PieChart, LineChart, Download } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import {
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  LineChart as RechartsLineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const areaData = [
  { name: 'Jakarta', value: 664, color: '#2563eb' },
  { name: 'Surabaya', value: 350, color: '#7c3aed' },
  { name: 'Bandung', value: 168, color: '#0891b2' },
  { name: 'Medan', value: 265, color: '#10b981' },
  { name: 'Semarang', value: 373, color: '#f59e0b' },
]

const featureData = [
  { name: 'Cities', count: 5 },
  { name: 'Roads', count: 1 },
  { name: 'Boundaries', count: 1 },
  { name: 'POIs', count: 2 },
]

const temporalData = [
  { month: 'Jan', features: 2 },
  { month: 'Feb', features: 4 },
  { month: 'Mar', features: 5 },
  { month: 'Apr', features: 7 },
  { month: 'May', features: 9 },
  { month: 'Jun', features: 9 },
]

export default function Reports() {
  const handleExportPDF = () => {
    alert('PDF export functionality coming soon!')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Reports & Visualization</h1>
          <p className="text-slate-600">Analytics and insights from your geographic data</p>
        </div>
        <Button onClick={handleExportPDF}>
          <Download className="mr-2 h-4 w-4" />
          Export PDF Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Area Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Area Distribution
            </CardTitle>
            <CardDescription>Distribution of areas by city (km²)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={areaData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {areaData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Feature Statistics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Feature Statistics
            </CardTitle>
            <CardDescription>Count of features by type</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={featureData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Temporal Data */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LineChart className="h-5 w-5" />
              Temporal Data Trends
            </CardTitle>
            <CardDescription>Feature count over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsLineChart data={temporalData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="features"
                  stroke="#2563eb"
                  strokeWidth={2}
                  name="Features"
                />
              </RechartsLineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-primary">9</div>
            <p className="text-sm text-slate-600 mt-1">Total Features</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-secondary">1,820</div>
            <p className="text-sm text-slate-600 mt-1">Total Area (km²)</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-accent">5</div>
            <p className="text-sm text-slate-600 mt-1">Data Layers</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">100%</div>
            <p className="text-sm text-slate-600 mt-1">Data Quality</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}






