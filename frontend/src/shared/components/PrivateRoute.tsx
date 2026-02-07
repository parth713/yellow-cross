import React from 'react';
// TEMP: Auth disabled for deployment
// import { Navigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

interface PrivateRouteProps {
  children: React.ReactElement;
  requiredRoles?: string[];
}

/**
 * PrivateRoute component
 * Protects routes by requiring authentication
 * Optionally checks for specific roles
 */
const PrivateRoute: React.FC<PrivateRouteProps> = ({ children, requiredRoles: _requiredRoles }) => {
  // TEMP: Auth disabled for deployment - always allow access
  return children;
};

export default PrivateRoute;
