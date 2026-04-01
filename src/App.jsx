import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, ROLES } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Services from './pages/Services';
import Vendors from './pages/Vendors';
import Booking from './pages/Booking';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import RegisterVendor from './pages/RegisterVendor';

function AppLayout() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <div className="min-h-screen flex flex-col">
      <Toaster position="top-center" reverseOrder={false} />
      {!isLoginPage && <Navbar />}
      <main className="flex-grow">
        <Routes>
          {/* Public */}
          <Route path="/login" element={<Login />} />

          {/* Requires login (any role) */}
          <Route path="/" element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          } />
          <Route path="/services" element={
            <ProtectedRoute>
              <Services />
            </ProtectedRoute>
          } />

          {/* User & Admin only */}
          <Route path="/vendors/:categoryId" element={
            <ProtectedRoute requiredRoles={[ROLES.USER, ROLES.ADMIN]}>
              <Vendors />
            </ProtectedRoute>
          } />
          <Route path="/booking" element={
            <ProtectedRoute requiredRoles={[ROLES.USER, ROLES.ADMIN]}>
              <Booking />
            </ProtectedRoute>
          } />

          {/* Vendor & Admin only */}
          <Route path="/dashboard" element={
            <ProtectedRoute requiredRoles={[ROLES.VENDOR, ROLES.ADMIN]}>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/register-vendor" element={
            <ProtectedRoute>
              <RegisterVendor />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      {!isLoginPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppLayout />
      </AuthProvider>
    </Router>
  );
}

export default App;
