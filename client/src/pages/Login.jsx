import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import useAuth from '../hooks/useAuth';
import { getErrorMessage } from '../utils/format';

export default function Login() {
  const { user, login, sessionMessage } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Already logged in (or just logged in): go back to where the user wanted to be.
  if (user) return <Navigate to={location.state?.from?.pathname || '/dashboard'} replace />;

  const setField = (name) => (e) => setForm((f) => ({ ...f, [name]: e.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = 'Enter a valid email address';
    if (!form.password) found.password = 'Enter your password';
    setErrors(found);
    setServerError('');
    if (Object.keys(found).length) return;

    setSubmitting(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
    } catch (err) {
      setServerError(getErrorMessage(err));
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="Welcome back" subtitle="Log in to see your tasks and team progress.">
      {(serverError || sessionMessage) && <div className="banner banner-error" role="alert">{serverError || sessionMessage}</div>}
      <form onSubmit={handleSubmit} noValidate className="form-grid">
        <FormField id="login-email" label="Email" error={errors.email}>
          <input id="login-email" type="email" autoComplete="email" value={form.email} onChange={setField('email')} aria-invalid={Boolean(errors.email)} />
        </FormField>
        <FormField id="login-password" label="Password" error={errors.password}>
          <input id="login-password" type="password" autoComplete="current-password" value={form.password} onChange={setField('password')} aria-invalid={Boolean(errors.password)} />
        </FormField>
        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>{submitting ? 'Logging in...' : 'Log in'}</button>
      </form>
      <p className="auth-switch">New to TaskFlow? <Link to="/register">Create an account</Link></p>
    </AuthLayout>
  );
}
