import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import WelcomePage from '../pages/WelcomePage'
import SuppliersPage from '../pages/SuppliersPage'

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"            element={<WelcomePage />} />
        <Route path="/suppliers" element={<SuppliersPage />} />
        <Route path="*"            element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
