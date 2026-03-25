import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import HomePage from './pages/HomePage';
import PropertyPage from './pages/PropertyPage';
import SellPage from './pages/SellPage';
import LoginPage from './components/auth/LoginPage';
import ModerationPage from './pages/ModerationPage';
import ModerationDetailPage from './pages/ModerationDetailPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* Public */}
          <Route path="/" element={<HomePage />} />
          <Route path="/property/:id" element={<PropertyPage />} />
          <Route path="/sell" element={<SellPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Moderator + Admin */}
          <Route
            path="/moderation"
            element={
              <ProtectedRoute roles={['moderator', 'admin']}>
                <ModerationPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/moderation/:id"
            element={
              <ProtectedRoute roles={['moderator', 'admin']}>
                <ModerationDetailPage />
              </ProtectedRoute>
            }
          />

          {/* Admin only */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={['admin']}>
                <AdminPage />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
