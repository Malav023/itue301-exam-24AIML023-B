import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import BookParcelPage from './pages/BookParcelPage';
import MyParcelsPage from './pages/MyParcelsPage';

// "Before" bundle measurement: swap the next line for
//   import AgentPanel from './pages/AgentPanel';
const AgentPanel = lazy(() => import('./pages/AgentPanel'));

export default function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/book" element={<ProtectedRoute role="customer"><BookParcelPage /></ProtectedRoute>} />
        <Route path="/my-parcels" element={<ProtectedRoute role="customer"><MyParcelsPage /></ProtectedRoute>} />
        <Route path="/agent" element={
          <ProtectedRoute role="agent">
            <Suspense fallback={<p>Loading agent tools…</p>}><AgentPanel /></Suspense>
          </ProtectedRoute>
        } />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
