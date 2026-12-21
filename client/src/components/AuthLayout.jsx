// Shared two-column layout for the Login and Register pages.
export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth-page">
      <aside className="auth-aside">
        <div className="brand">
          <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#2F4BA8" /><path d="M18 33l9 9 19-21" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="brand-name">TaskFlow</span>
        </div>
        <h2>Know who is doing what, and by when.</h2>
        <p>Create tasks, assign them to your team, set deadlines and watch the work move from Pending to Completed.</p>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          <h1>{title}</h1>
          <p className="muted">{subtitle}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
