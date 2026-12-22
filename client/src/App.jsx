/**
 * App.jsx - route table.
 * Day 3 Stage 2: layout with sidebar, dashboard placeholder and All Tasks (admin only).
 * My Tasks, Kanban, Team and the real dashboard are added in the next stages.
 */
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AllTasks from './pages/AllTasks';
import NotFound from './pages/NotFound';
import { ROLES } from './utils/constants';

export default function App() {
    return (
        <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Everything inside here needs a logged-in user */}
        <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />

            {/* Admin only */}
            <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
                <Route path="/tasks" element={<AllTasks />} />
            </Route>
            </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
        </Routes>
    );
}