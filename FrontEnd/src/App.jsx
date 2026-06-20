import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Admin from './pages/Admin'; // Importing your actual Admin login page
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout'; 

import './index.css'; 

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Pages wrapped in Layout */}
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Admin />} />
        </Route>
        
        {/* Secure Dashboard routing */}
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            {/* FIX: Map BOTH paths to the Dashboard component */}
            <Route path="/admin" element={<Dashboard />} /> 
            <Route path="/dashboard" element={<Dashboard />} /> 
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}