import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import ProtectedRoute from '../components/ProtectedRoute';
// ...import other pages...

const AppRoutes = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={
        <ProtectedRoute>
          {/* Replace with your main page */}
          <div>Home Page</div>
        </ProtectedRoute>
      } />
      {/* ...other routes... */}
    </Routes>
  </BrowserRouter>
);

export default AppRoutes;
