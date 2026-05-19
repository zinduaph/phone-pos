import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Home from './pages/home'
import { Routes, Route } from 'react-router-dom'
import Onboard from './pages/onBoard'
import Login from './pages/login'
import Dashboard from './pages/dashboard'
import Sale from './pages/sale'
import DashBoradHome from './pages/dashboardHome'
import Product from './pages/product'
import CustomerPage from './pages/customerPage'
import TotalSales from './pages/totalSales'
import BulkEmail from './pages/bulkEmail'
import Personolized from './pages/personallizedEmail'
import {Toaster} from 'react-hot-toast'
export const backendUrl = import.meta.env.VITE_BACKEND_URL
function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || null)

  return (
    <>
      <Toaster/>
      <Routes>
        <Route path='/' element={<Home setToken={setToken} />} />
        <Route path="/onBoard" element={<Onboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard/>} >
        <Route index element={<DashBoradHome />} />
        <Route path="dashboradHome" element={<DashBoradHome/>} />
        <Route path="sale" element={<Sale/>} />
        <Route path="product" element={<Product/>}/>
        <Route path="customerPage" element={<CustomerPage/>}/>
        <Route path="totalSales" element={<TotalSales/>}/>
        <Route path="bulkEmail" element={<BulkEmail/>}/>
        <Route path="personalizedEmail" element={<Personolized/>}/>

        </Route>
        
      </Routes>
    </>
  )
}

export default App
