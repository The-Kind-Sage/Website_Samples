import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { App } from "./App";
import PatientBooking from './pages/PatientBooking';
import AdminDashboard from './pages/AdminDashboard';

// Protected Route Component
const ProtectedRoute = ({ 
  children, 
  allowedRoles 
}: { 
  children: React.ReactNode; 
  allowedRoles?: string[] 
}) => {
  const stored = localStorage.getItem('user');
  
  if (!stored) {
    return <Navigate to="/" replace />;
  }
  
  try {
    const user = JSON.parse(stored);
    const userRole = (user.userType || user.role || 'PATIENT').toUpperCase();
    
    // If no specific roles required, allow any logged in user
    if (!allowedRoles || allowedRoles.length === 0) {
      return <>{children}</>;
    }
    
    // Check if user has required role
    if (allowedRoles.map(r => r.toUpperCase()).includes(userRole)) {
      return <>{children}</>;
    } else {
      // Redirect to appropriate dashboard based on role
      if (userRole === 'ADMIN') {
        return <Navigate to="/admin" replace />;
      } else if (userRole === 'PROVIDER') {
        return <Navigate to="/provider" replace />;
      } else {
        return <Navigate to="/book" replace />;
      }
    }
  } catch {
    localStorage.removeItem('user');
    return <Navigate to="/" replace />;
  }
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Public Route - Landing Page */}
        <Route path="/" element={<App />} />
        
        {/* Patient Dashboard */}
        <Route 
          path="/book" 
          element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <PatientBooking />
            </ProtectedRoute>
          } 
        />
        
        {/* Support old patient-dashboard URL */}
        <Route 
          path="/patient-dashboard" 
          element={<Navigate to="/book" replace />} 
        />
        
        {/* Admin Dashboard */}
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* Provider Dashboard (if you have one) */}
        <Route 
          path="/provider" 
          element={
            <ProtectedRoute allowedRoles={['PROVIDER']}>
              <div>Provider Dashboard - Coming Soon</div>
            </ProtectedRoute>
          } 
        />
        
        {/* Catch all - redirect to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);