import useAuth from '../hooks/useAuth';

// Temporary Day 2 page: proves that login works and the route is protected.
export default function Dashboard() {
    const { user, logout } = useAuth();

    return (
        <div style={{ maxWidth: 560, margin: '80px auto', padding: 24, fontFamily: 'sans-serif' }}>
        <h1>Welcome, {user.fullName}</h1>
        <p>Email: {user.email}</p>
        <p>Role: {user.role}</p>
        <p>The full dashboard will be built on Day 3.</p>
        <button onClick={logout}>Log out</button>
        </div>
    );
}