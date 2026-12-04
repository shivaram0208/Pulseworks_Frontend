import { useAuth } from '../context/AuthContext';
import PublicLayout from '../layouts/PublicLayout';
import AppLayout from '../layouts/AppLayout';
import AuthPage from '../pages/AuthPage';
import TasksPage from '../pages/TasksPage';
import TaskDetailPage from '../pages/TaskDetailPage';
import AnalyticsPage from '../pages/AnalyticsPage';
import SettingsPage from '../pages/SettingsPage';
import AdminPage from '../pages/AdminPage';
import ProtectedRoute from './ProtectedRoute';
import { Redirect, useRouter } from './router';

export default function AppRoutes() {
  const { user, loading } = useAuth();
  const { path, state } = useRouter();
  if (loading) return <p className="content muted">Loading…</p>;

  if (path === '/login' || path === '/signup') {
    // Only same-app paths are honoured as a return target.
    const from = state?.from?.startsWith('/') && !state.from.startsWith('//') ? state.from : '/tasks';
    if (user) return <Redirect to={from} />;
    return <PublicLayout><AuthPage key={path} mode={path.slice(1)} /></PublicLayout>;
  }

  const detail = /^\/tasks\/([a-f\d]{24})$/i.exec(path);
  let page;
  let role;
  if (path === '/tasks' || path === '/tasks/new') page = <TasksPage creating={path === '/tasks/new'} />;
  else if (detail) page = <TaskDetailPage key={detail[1]} id={detail[1]} />;
  else if (path === '/analytics') page = <AnalyticsPage />;
  else if (path === '/settings') page = <SettingsPage />;
  else if (path === '/admin') { page = <AdminPage />; role = 'admin'; }
  else if (path === '/') return <Redirect to="/tasks" />;
  else page = <h1>Page not found</h1>;

  return (
    <ProtectedRoute role={role}>
      <AppLayout>{page}</AppLayout>
    </ProtectedRoute>
  );
}
