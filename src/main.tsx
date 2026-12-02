import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import AdminApp from './admin/AdminApp.tsx'
import Privacy from './pages/Privacy.tsx'
import ExecutivePreview from './pages/ExecutivePreview.tsx'
import BusinessVision from './pages/BusinessVision.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/executive-preview" element={<ExecutivePreview />} />
        <Route path="/business-vision" element={<BusinessVision />} />
        <Route path="/*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
