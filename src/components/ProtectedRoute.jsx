import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requiredRoles }) => {
  const { auth } = useAuth();
  const location = useLocation();

  // Not logged in → redirect to login
  if (!auth) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If specific roles are required, check access
  if (requiredRoles && !requiredRoles.includes(auth.role)) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl p-12 text-center max-w-md border border-red-100 shadow-[0_4px_20px_rgba(0,0,0,.06)]">
          <div className="text-5xl mb-5">🚫</div>
          <h2 className="text-2xl font-extrabold text-forest-950 mb-3">Access Denied</h2>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            Your role <span className="font-bold text-forest-700">({auth.config.label})</span> doesn't have permission to view this page.
          </p>
          <a href="/" className="btn-primary inline-block text-sm">← Go to Home</a>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
