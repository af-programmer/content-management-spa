import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext';
import { CacheProvider } from './cache/CacheContext';
import Login from './auth/Login';
import Register from './auth/Register';
import Home from './Home';
import Todos from './pages/todos/Todos';
import Posts from './pages/posts/Posts';
import Albums from './pages/albums/Albums';
import { useEffect } from 'react';
import './App.css';
import './styles/Components.css';
import './styles/ModernComponents.css';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading, user } = useAuth();
  const params = useParams();

  useEffect(() => {
    if (isAuthenticated && user && params.userId && params.userId !== String(user.id)) {
      alert('You do not have permission to access this data');
    }
  }, [params.userId, user?.id, isAuthenticated]);

  if (loading) {
    return <div className="loading-container">Loading...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <CacheProvider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/home" element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            } />

            <Route path="/users/:userId/todos" element={
              <ProtectedRoute>
                <Todos />
              </ProtectedRoute>
            } />

            <Route path="/users/:userId/posts" element={
              <ProtectedRoute>
                <Posts />
              </ProtectedRoute>
            } />

            <Route path="/users/:userId/albums" element={
              <ProtectedRoute>
                <Albums />
              </ProtectedRoute>
            } />

            <Route path="/users/:userId/albums/:albumId/photos" element={
              <ProtectedRoute>
                <Albums />
              </ProtectedRoute>
            } />

            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </CacheProvider>
  );
}

export default App;