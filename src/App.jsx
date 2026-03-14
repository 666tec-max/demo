import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Sidebar from './components/Sidebar';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import DepartmentsPage from './pages/DepartmentsPage';
import GradesPage from './pages/GradesPage';
import SkillsPage from './pages/SkillsPage';
import ShiftsPage from './pages/ShiftsPage';
import ThemeSettingsPage from './pages/ThemeSettingsPage';
import AuditLogPage from './pages/AuditLogPage';

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}

function AppShell() {
  return (
    <ThemeProvider>
      <div className="app-layout">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/departments" element={<DepartmentsPage />} />
            <Route path="/grades" element={<GradesPage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/shifts" element={<ShiftsPage />} />
            <Route path="/themes" element={<ThemeSettingsPage />} />
            <Route path="/audit-log" element={<AuditLogPage />} />
            {/* Placeholder routes for future phases */}
            <Route path="/staff" element={<PlaceholderPage title="Staff Management" desc="Coming in Phase 2" />} />
            <Route path="/demand" element={<PlaceholderPage title="Demand Configuration" desc="Coming in Phase 2" />} />
            <Route path="/roster" element={<PlaceholderPage title="Roster Generation" desc="Coming in Phase 2" />} />
            <Route path="/fairness" element={<PlaceholderPage title="Fairness Analysis" desc="Coming in Phase 2" />} />
          </Routes>
        </main>
      </div>
    </ThemeProvider>
  );
}

function PlaceholderPage({ title, desc }) {
  return (
    <div>
      <div className="page-header">
        <h1>{title}</h1>
        <p>{desc}</p>
      </div>
      <div className="card empty-state">
        <h3>🚧 Under Construction</h3>
        <p>This module will be available in a future update.</p>
      </div>
    </div>
  );
}

export default function App() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return null;

  return (
    <Routes>
      <Route path="/login" element={
        isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />
      } />
      <Route path="/*" element={
        <ProtectedRoute>
          <AppShell />
        </ProtectedRoute>
      } />
    </Routes>
  );
}
