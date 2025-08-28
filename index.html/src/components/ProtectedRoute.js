import React from 'react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, isAuthenticated, userType, requiredUserType }) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requiredUserType && userType !== requiredUserType) {
    return <Navigate to="/" replace />; // Redirige a la página principal si no tiene el tipo de usuario correcto
  }

  return children;
};

export default ProtectedRoute;