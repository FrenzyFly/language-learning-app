import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Loader } from '../../styles/components';

const PrivateRoute: React.FC = () => {
  const { state } = useAuth();
  const { isAuthenticated, loading } = state;

  if (loading) {
    return <Loader>Загрузка...</Loader>;
  }

  return isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute; 