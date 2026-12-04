import { createRoot } from 'react-dom/client';
import { AuthProvider } from './src/context/AuthContext';
import { RouterProvider } from './src/routes/router';
import AppRoutes from './src/routes/AppRoutes';

createRoot(document.getElementById('root')).render(
  <RouterProvider>
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  </RouterProvider>
);
