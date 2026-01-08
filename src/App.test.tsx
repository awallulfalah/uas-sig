// Temporary test file to verify React is working
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function TestPage() {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f0f0f0', minHeight: '100vh' }}>
      <h1 style={{ color: '#2563eb', fontSize: '32px' }}>React is Working!</h1>
      <p style={{ color: '#666', marginTop: '10px' }}>
        If you see this, React is rendering correctly.
      </p>
      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: 'white', borderRadius: '8px' }}>
        <p>This is a simple test page without any complex dependencies.</p>
      </div>
    </div>
  )
}

function TestApp() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<TestPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default TestApp






