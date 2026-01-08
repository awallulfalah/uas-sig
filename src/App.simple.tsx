// Simple version without path aliases for testing
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function SimpleLanding() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: '40px',
      backgroundColor: '#f8fafc',
      fontFamily: 'system-ui, sans-serif'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <nav style={{ 
          marginBottom: '40px',
          padding: '20px',
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{ color: '#2563eb', fontSize: '24px', margin: 0 }}>
            🗺️ GIS Application
          </h1>
        </nav>
        
        <div style={{ 
          textAlign: 'center',
          padding: '60px 20px',
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{ 
            fontSize: '48px',
            color: '#1e293b',
            marginBottom: '20px'
          }}>
            Geographic Information System
          </h1>
          <p style={{ 
            fontSize: '20px',
            color: '#64748b',
            marginBottom: '40px'
          }}>
            Professional GIS platform for mapping and spatial analysis
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <a 
              href="/dashboard"
              style={{
                padding: '12px 24px',
                backgroundColor: '#2563eb',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '6px',
                fontWeight: '500'
              }}
            >
              Get Started
            </a>
            <button style={{
              padding: '12px 24px',
              backgroundColor: 'white',
              color: '#2563eb',
              border: '1px solid #2563eb',
              borderRadius: '6px',
              fontWeight: '500',
              cursor: 'pointer'
            }}>
              Learn More
            </button>
          </div>
        </div>

        <div style={{ 
          marginTop: '40px',
          padding: '40px',
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '32px', marginBottom: '20px', color: '#1e293b' }}>
            Features
          </h2>
          <div style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px'
          }}>
            {['Interactive Maps', 'Spatial Analysis', 'Data Management', 'Reports'].map((feature) => (
              <div key={feature} style={{
                padding: '20px',
                border: '1px solid #e2e8f0',
                borderRadius: '8px'
              }}>
                <h3 style={{ color: '#2563eb', marginBottom: '10px' }}>{feature}</h3>
                <p style={{ color: '#64748b', fontSize: '14px' }}>
                  Professional tools for geographic data analysis
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function SimpleApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SimpleLanding />} />
      </Routes>
    </BrowserRouter>
  )
}






