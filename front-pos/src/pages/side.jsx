

// App.jsx (or wherever your routes are defined)
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Sales from './pages/Sales';
import TotalSales from './pages/TotalSales';
import ProductTrack from './pages/ProductTrack';
import CustomerManagement from './pages/CustomerManagement';
import DashboardHome from './pages/DashboardHome';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />}>
          {/* index = the default content when at /dashboard */}
          <Route index element={<DashboardHome />} />
          <Route path="sales" element={<Sales />} />
          <Route path="total-sales" element={<TotalSales />} />
          <Route path="product-track" element={<ProductTrack />} />
          <Route path="customers" element={<CustomerManagement />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}