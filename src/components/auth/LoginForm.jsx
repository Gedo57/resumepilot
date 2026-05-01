import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import AuthInput from './AuthInput.jsx';
import PasswordInput from './PasswordInput.jsx';
import SocialAuthButtons from './SocialAuthButtons.jsx';
import { getSafeRedirectPath, setDemoUser } from '../../utils/auth.js';
import { validateEmail, validatePassword } from '../../utils/validation.js';

const DEMO_USER = {
  username: 'Admin',
  password: 'Admin',
};

export default function LoginForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState({ email: '', password: '', remember: true });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSuccess('');
  }

  function validateLogin() {
    const loginValue = values.email.trim();
    const passwordValue = values.password.trim();

    if (loginValue === DEMO_USER.username && passwordValue === DEMO_USER.password) {
      return {};
    }

    const nextErrors = {};

    if (loginValue !== DEMO_USER.username) {
      nextErrors.email = loginValue
        ? 'Use the demo username Admin, or enter a valid email for UI validation.'
        : 'Username or email is required.';

      if (loginValue.includes('@')) {
        const emailError = validateEmail(loginValue);
        if (emailError) nextErrors.email = emailError;
      }
    }

    if (passwordValue !== DEMO_USER.password) {
      nextErrors.password = passwordValue
        ? 'Use the demo password Admin to enter the dashboard.'
        : validatePassword(passwordValue);
    }

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateLogin();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      const redirectTo = getSafeRedirectPath(searchParams.get('redirect'), '/dashboard');
      setDemoUser({ name: 'Admin', email: 'admin@resumepilot.test', role: 'Workspace Admin' });
      setSuccess(
        redirectTo.includes('/checkout')
          ? 'Demo login successful. Redirecting to payment...'
          : 'Demo login successful. Redirecting to dashboard...',
      );
      window.setTimeout(() => navigate(redirectTo), 450);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="rounded-2xl border border-brand-200 bg-brand-50 px-4 py-3 text-sm font-semibold text-slate-800 dark:border-brand-400/30 dark:bg-brand-400/10 dark:text-brand-100">
        Demo access: <span className="font-black">Admin</span> / <span className="font-black">Admin</span>
      </div>

      <SocialAuthButtons />

      <div className="flex items-center gap-4 py-2">
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">or</span>
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
      </div>

      <AuthInput
        id="email"
        name="email"
        label="Email or username"
        type="text"
        placeholder="Admin"
        value={values.email}
        onChange={updateField}
        error={errors.email}
      />

      <PasswordInput
        id="password"
        name="password"
        label="Password"
        placeholder="Admin"
        value={values.password}
        onChange={updateField}
        error={errors.password}
      />

      <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <label className="flex items-center gap-2 font-semibold text-slate-600 dark:text-slate-300">
          <input
            type="checkbox"
            name="remember"
            checked={values.remember}
            onChange={updateField}
            className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900"
          />
          Remember me
        </label>
        <Link to="/forgot-password" className="font-bold text-brand-700 hover:text-brand-800 dark:text-brand-300 dark:hover:text-brand-200">
          Forgot password?
        </Link>
      </div>

      {success && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200">
          {success}
        </div>
      )}

      <Button type="submit" className="w-full" size="lg">
        Log in
      </Button>
    </form>
  );
}
