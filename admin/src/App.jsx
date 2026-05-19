import { useEffect } from 'react'
import './App.css'
import Login from './components/adminLogin'
import Dashboard from './pages/dashboard'
import Home from './pages/home'
import { Routes, Route, Navigate } from 'react-router-dom'
import Track from './pages/track'
import Total from './pages/TotalSales'
import Consumer from './pages/consumer'
import UploadItems from './pages/uploadItems'
import { Toaster } from 'react-hot-toast'
import Stock from './pages/stock'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuth } from './context/AuthContext'

export const backendUrl = import.meta.env.VITE_BACKEND_URL

function App() {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    )
  }

  return (
    <>
      <Toaster />
      <Routes>
        {/* If already logged in, redirect from login page to dashboard */}
        <Route
          path='/'
          element={isAuthenticated ? <Navigate to='/dashboard' replace /> : <Login />}
        />

        {/* Protected dashboard routes */}
        <Route
          path='/dashboard'
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path='track' element={<Track />} />
          <Route path='TotalSales' element={<Total />} />
          <Route path='consumer' element={<Consumer />} />
          <Route path='uploadItems' element={<UploadItems />} />
          <Route path='stock' element={<Stock />} />
        </Route>

        {/* Catch-all redirect to login */}
        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </>
  )
}

export default App
