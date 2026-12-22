/**
 * App.jsx - route table.
 *   Any logged in:  /dashboard, /kanban, /profile
 *   Admin only:     /tasks, /team
 *   Member only:    /my-tasks
 */
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import AllTasks from './pages/AllTasks';
import MyTasks from './pages/MyTasks';
import KanbanBoard from './pages/KanbanBoard';
import TeamMembers from './pages/TeamMembers';
import Profile from './pages/Profile';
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
            <Route path="/kanban" element={<KanbanBoard />} />
            <Route path="/profile" element={<Profile />} />

            {/* Admin only */}
            <Route element={<ProtectedRoute roles={[ROLES.ADMIN]} />}>
                <Route path="/tasks" element={<AllTasks />} />
                <Route path="/team" element={<TeamMembers />} />
            </Route>

            {/* Member only */}
            <Route element={<ProtectedRoute roles={[ROLES.MEMBER]} />}>
                <Route path="/my-tasks" element={<MyTasks />} />
            </Route>
            </Route>
        </Route>

        <Route path="*" element={<NotFound />} />
        </Routes>
    );
}