import useAuth from '../hooks/useAuth';

// Temporary page: the real dashboard is built in Stage 4.
export default function Dashboard() {
    const { user } = useAuth();

    return (
        <div>
        <h1>Welcome, {user.fullName}</h1>
        <p>Role: {user.role}</p>
        <p>The full dashboard will be built later today.</p>
        </div>
    );
}