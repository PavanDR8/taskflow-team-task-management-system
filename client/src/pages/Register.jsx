import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import FormField from '../components/FormField';
import useAuth from '../hooks/useAuth';
import useToast from '../hooks/useToast';
import { getErrorMessage } from '../utils/format';

export default function Register() {
  const { user, register } = useAuth();
  const toast = useToast();
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '', role: 'MEMBER', adminCode: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const setField = (name) => (e) => setForm((f) => ({ ...f, [name]: e.target.value }));

  const validate = () => {
    const found = {};
    if (form.fullName.trim().length < 2) found.fullName = 'Full name must be at least 2 characters';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = 'Enter a valid email address';
    if (form.password.length < 8) found.password = 'Password must be at least 8 characters';
    else if (!/[A-Za-z]/.test(form.password) || !/[0-9]/.test(form.password)) found.password = 'Password needs at least one letter and one number';
    if (form.confirmPassword !== form.password) found.confirmPassword = 'Passwords do not match';
    if (form.role === 'ADMIN' && !form.adminCode.trim()) found.adminCode = 'Enter the manager registration code';
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');
    if (!validate()) return;
    setSubmitting(true);
    try {
      await register({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        password: form.password,
        role: form.role,
        adminCode: form.role === 'ADMIN' ? form.adminCode.trim() : undefined,
      });
      toast.success('Account created. Welcome to TaskFlow!');
    } catch (err) {
      const list = err.response?.data?.errors;
      if (Array.isArray(list)) setErrors(Object.fromEntries(list.map((e) => [e.field, e.message])));
      setServerError(getErrorMessage(err));
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="Create your account" subtitle="Join your team and start tracking work.">
      {serverError && <div className="banner banner-error" role="alert">{serverError}</div>}
      <form onSubmit={handleSubmit} noValidate className="form-grid">
        <FormField id="reg-name" label="Full name" error={errors.fullName}>
          <input id="reg-name" type="text" autoComplete="name" value={form.fullName} onChange={setField('fullName')} aria-invalid={Boolean(errors.fullName)} />
        </FormField>
        <FormField id="reg-email" label="Email" error={errors.email}>
          <input id="reg-email" type="email" autoComplete="email" value={form.email} onChange={setField('email')} aria-invalid={Boolean(errors.email)} />
        </FormField>
        <div className="form-row">
          <FormField id="reg-password" label="Password" error={errors.password} hint="At least 8 characters, with a letter and a number">
            <input id="reg-password" type="password" autoComplete="new-password" value={form.password} onChange={setField('password')} aria-invalid={Boolean(errors.password)} />
          </FormField>
          <FormField id="reg-confirm" label="Confirm password" error={errors.confirmPassword}>
            <input id="reg-confirm" type="password" autoComplete="new-password" value={form.confirmPassword} onChange={setField('confirmPassword')} aria-invalid={Boolean(errors.confirmPassword)} />
          </FormField>
        </div>

        <fieldset className="role-picker">
          <legend>I am joining as</legend>
          <label className={`role-option ${form.role === 'MEMBER' ? 'role-option-active' : ''}`}>
            <input type="radio" name="role" value="MEMBER" checked={form.role === 'MEMBER'} onChange={setField('role')} />
            <span><strong>Team Member</strong><small>View and update tasks assigned to me</small></span>
          </label>
          <label className={`role-option ${form.role === 'ADMIN' ? 'role-option-active' : ''}`}>
            <input type="radio" name="role" value="ADMIN" checked={form.role === 'ADMIN'} onChange={setField('role')} />
            <span><strong>Admin / Team Manager</strong><small>Create, assign and monitor all tasks</small></span>
          </label>
        </fieldset>

        {form.role === 'ADMIN' && (
          <FormField id="reg-code" label="Manager registration code" error={errors.adminCode} hint="Provided by your organisation. Required for manager accounts.">
            <input id="reg-code" type="password" autoComplete="off" value={form.adminCode} onChange={setField('adminCode')} aria-invalid={Boolean(errors.adminCode)} />
          </FormField>
        )}

        <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>{submitting ? 'Creating account...' : 'Create account'}</button>
      </form>
      <p className="auth-switch">Already registered? <Link to="/login">Log in</Link></p>
    </AuthLayout>
  );
}
