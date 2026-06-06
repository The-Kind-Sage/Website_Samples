import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { App } from "./App";
import PatientBooking from './pages/PatientBooking';
import AdminDashboard from './pages/AdminDashboard';
import ProviderDashboard from './pages/ProviderDashboard';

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
    
    if (!allowedRoles || allowedRoles.length === 0) {
      return <>{children}</>;
    }
    
    if (allowedRoles.map(r => r.toUpperCase()).includes(userRole)) {
      return <>{children}</>;
    } else {
      if (userRole === 'ADMIN') {
        return <Navigate to="/admin" replace />;
      } else if (userRole === 'PROVIDER' || userRole === 'DOCTOR') {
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
        <Route path="/" element={<App />} />
        
        <Route 
          path="/book" 
          element={
            <ProtectedRoute allowedRoles={['PATIENT']}>
              <PatientBooking />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/patient-dashboard" 
          element={<Navigate to="/book" replace />} 
        />
        
        <Route 
          path="/admin" 
          element={
            <ProtectedRoute allowedRoles={['ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/provider" 
          element={
            <ProtectedRoute allowedRoles={['PROVIDER', 'DOCTOR']}>
              <ProviderDashboard />
            </ProtectedRoute>
          } 
        />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);