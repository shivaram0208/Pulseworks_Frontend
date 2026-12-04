import { useState } from 'react';
import Button from '../components/Button';
import Field from '../components/Field';
import { useAuth } from '../context/AuthContext';
import { Link, useRouter } from '../routes/router';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// SCR-01
export default function AuthPage({ mode }) {
  const isSignup = mode === 'signup';
  const { login, signup } = useAuth();
  const { state } = useRouter();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: '' }); };

  async function submit(e) {
    e.preventDefault();
    const next = {};
    if (isSignup && form.name.trim().length < 2) next.name = 'Name must be 2-60 characters';
    if (!EMAIL.test(form.email.trim())) next.email = 'Enter a valid email address';
    if (isSignup && form.password.length < 8) next.password = 'Password must be 8-72 characters';
    if (!isSignup && !form.password) next.password = 'Enter your password';
    setErrors(next);
    setBanner('');
    if (Object.keys(next).length) return;
    setBusy(true);
    try {
      // On success the route table redirects to the originally requested page.
      await (isSignup ? signup(form) : login({ email: form.email, password: form.password }));
    } catch (err) {
      setBanner(!isSignup && err.status === 401 ? 'Invalid email or password' : err.message);
      setBusy(false);
    }
  }

  return (
    <form className="card auth" onSubmit={submit} noValidate>
      <h1>{isSignup ? 'Create a workspace' : 'Log in to PulseWorks AI'}</h1>
      {banner && <div className="alert" role="alert">{banner}</div>}
      {isSignup && (
        <Field label="Name" error={errors.name}><input autoComplete="name" maxLength="60" value={form.name} onChange={set('name')} /></Field>
      )}
      <Field label="Email" error={errors.email}>
        <input type="email" autoComplete="email" className={errors.email ? 'invalid' : ''} value={form.email} onChange={set('email')} />
      </Field>
      <Field label="Password" error={errors.password}>
        <input type="password" autoComplete={isSignup ? 'new-password' : 'current-password'} value={form.password} onChange={set('password')} />
      </Field>
      <Button type="submit" variant="primary" disabled={busy}>{isSignup ? 'Sign up' : 'Log in'}</Button>
      <Link to={isSignup ? '/login' : '/signup'} state={state}>{isSignup ? 'Already have an account? Log in' : 'New here? Create a workspace'}</Link>
      {state?.from && <span className="muted">Log in to continue to {state.from}</span>}
    </form>
  );
}
