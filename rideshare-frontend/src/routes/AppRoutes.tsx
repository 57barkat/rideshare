import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ProtectedRoute from '../components/ProtectedRoute';
import HomePage from '../pages/homePage';
import Layout from '../components/Layout';
import PropertyImageUpload from '../components/PropertyImageUpload';

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout>
              <HomePage />
            </Layout>

          </ProtectedRoute>
        }
      />
      {/* Example for another protected page */}
      <Route
        path="/upload"
        element={
          <ProtectedRoute>
            <Layout>
              <PropertyImageUpload propertyId={1} />
            </Layout>
          </ProtectedRoute>
        }
      />
      {/* ...other routes... */}
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
