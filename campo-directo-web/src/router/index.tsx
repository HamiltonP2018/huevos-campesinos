import { createBrowserRouter, Navigate, Outlet } from 'react-router-dom';
import { PublicLayout } from '../layouts/PublicLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { useAuthStore } from '../store/authStore';

import HomePage from '../pages/HomePage';
import ProductsPage from '../pages/ProductsPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import ProducersPage from '../pages/ProducersPage';
import ProducerProfilePage from '../pages/ProducerProfilePage';
import MapPage from '../pages/MapPage';
import SearchPage from '../pages/SearchPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ProducerDashboardPage from '../pages/ProducerDashboardPage';
import ConsumerDashboardPage from '../pages/ConsumerDashboardPage';
import MessagesPage from '../pages/MessagesPage';
import FavoritesPage from '../pages/FavoritesPage';
import NotFoundPage from '../pages/NotFoundPage';

function ProtectedRoute({ roles }: { roles?: Array<'producer' | 'consumer'> }) {
  const { isAuthenticated, user } = useAuthStore();
  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }
  if (roles && user && !roles.includes(user.role as 'producer' | 'consumer')) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/productos', element: <ProductsPage /> },
      { path: '/productos/:id', element: <ProductDetailPage /> },
      { path: '/productores', element: <ProducersPage /> },
      { path: '/productores/:id', element: <ProducerProfilePage /> },
      { path: '/mapa', element: <MapPage /> },
      { path: '/buscar', element: <SearchPage /> },

      {
        element: <ProtectedRoute />,
        children: [
          { path: '/cuenta/mensajes', element: <MessagesPage /> },
          { path: '/cuenta/favoritos', element: <FavoritesPage /> },
        ],
      },

      {
        element: <ProtectedRoute roles={['producer']} />,
        children: [
          { path: '/cuenta/dashboard', element: <ProducerDashboardPage /> },
        ],
      },

      {
        element: <ProtectedRoute roles={['consumer']} />,
        children: [
          { path: '/cuenta', element: <ConsumerDashboardPage /> },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/auth/login', element: <LoginPage /> },
      { path: '/auth/registro', element: <RegisterPage /> },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
]);
