import { Link } from 'react-router-dom'
import { 
  Map, 
  Layers, 
  Search, 
  BarChart3, 
  Database, 
  Zap,
  ArrowRight,
  Check
} from 'lucide-react'
import Button from '@/components/ui/Button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'

export default function LandingPage() {
  const features = [
    {
      icon: Map,
      title: 'Interactive Maps',
      description: 'Explore geographic data with multiple layers and customizable views',
    },
    {
      icon: Search,
      title: 'Geocoding',
      description: 'Search addresses and convert coordinates to locations instantly',
    },
    {
      icon: Layers,
      title: 'Spatial Analysis',
      description: 'Perform buffer, proximity, and overlay analysis on your data',
    },
    {
      icon: Database,
      title: 'Data Management',
      description: 'Upload, edit, and manage GeoJSON, KML, and Shapefile data',
    },
    {
      icon: BarChart3,
      title: 'Visualization',
      description: 'Create charts and generate comprehensive reports',
    },
    {
      icon: Zap,
      title: 'Real-time Updates',
      description: 'Get instant updates and real-time data synchronization',
    },
  ]

  const stats = [
    { label: 'Active Users', value: '10K+' },
    { label: 'Maps Created', value: '50K+' },
    { label: 'Data Points', value: '1M+' },
    { label: 'Countries', value: '150+' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/20 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <Map className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold text-slate-900">GIS Application</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost">Dashboard</Button>
            </Link>
            <Link to="/dashboard">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Powerful Geographic
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {' '}Information System
            </span>
          </h1>
          <p className="mb-8 text-xl text-slate-600">
            Create, analyze, and visualize geographic data with our comprehensive GIS platform.
            Built for professionals who need powerful mapping and spatial analysis tools.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/dashboard">
              <Button size="lg" className="w-full sm:w-auto">
                Explore Dashboard
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-slate-200 bg-white/50 py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="mb-2 text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-slate-900">Key Features</h2>
            <p className="text-lg text-slate-600">
              Everything you need for professional geographic data management
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardHeader>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary to-secondary py-20">
        <div className="container mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center text-white">
            <h2 className="mb-4 text-4xl font-bold">Ready to Get Started?</h2>
            <p className="mb-8 text-xl text-white/90">
              Join thousands of users who trust our platform for their GIS needs
            </p>
            <Link to="/dashboard">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                Start Exploring
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <Map className="h-6 w-6 text-primary" />
                <span className="text-lg font-bold">GIS Application</span>
              </div>
              <p className="text-sm text-slate-600">
                Professional geographic information system for modern web applications.
              </p>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">Product</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/dashboard" className="hover:text-primary">Dashboard</Link></li>
                <li><Link to="/analysis" className="hover:text-primary">Analysis</Link></li>
                <li><Link to="/data" className="hover:text-primary">Data Management</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">Resources</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-primary">Documentation</a></li>
                <li><a href="#" className="hover:text-primary">API Reference</a></li>
                <li><a href="#" className="hover:text-primary">Support</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-semibold">Company</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><a href="#" className="hover:text-primary">About</a></li>
                <li><a href="#" className="hover:text-primary">Contact</a></li>
                <li><a href="#" className="hover:text-primary">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-slate-200 pt-8 text-center text-sm text-slate-600">
            © 2024 GIS Application. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}






