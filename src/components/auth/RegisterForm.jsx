import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import AuthInput from './AuthInput.jsx';
import PasswordInput from './PasswordInput.jsx';
import SocialAuthButtons from './SocialAuthButtons.jsx';
import { getSafeRedirectPath, setDemoUser } from '../../utils/auth.js';
import { getPasswordStrength, validateConfirmPassword, validateEmail, validateName, validatePassword } from '../../utils/validation.js';

export default function RegisterForm() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState({ name: '', email: '', password: '', confirmPassword: '', terms: false });
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const strength = getPasswordStrength(values.password);

  function updateField(event) {
    const { name, value, type, checked } = event.target;
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSuccess('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {
      name: validateName(values.name),
      email: validateEmail(values.email),
      password: validatePassword(values.password),
      confirmPassword: validateConfirmPassword(values.password, values.confirmPassword),
      terms: values.terms ? '' : 'You must accept the terms to continue.',
    };

    Object.keys(nextErrors).forEach((key) => {
      if (!nextErrors[key]) delete nextErrors[key];
    });

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      const redirectTo = getSafeRedirectPath(searchParams.get('redirect'), '/dashboard');
      setDemoUser({ name: values.name.trim(), email: values.email.trim(), role: 'Workspace User' });
      setSuccess(
        redirectTo.includes('/checkout')
          ? 'Demo account created. Redirecting to payment...'
          : 'Demo account created. Redirecting to dashboard...',
      );
      window.setTimeout(() => navigate(redirectTo), 500);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <SocialAuthButtons />

      <div className="flex items-center gap-4 py-2">
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
        <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">or</span>
        <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
      </div>

      <AuthInput
        id="name"
        name="name"
        label="Full name"
        type="text"
        placeholder="Ahmed Mostafa"
        value={values.name}
        onChange={updateField}
        error={errors.name}
      />

      <AuthInput
        id="register-email"
        name="email"
        label="Email address"
        type="email"
        placeholder="ahmed@example.com"
        value={values.email}
        onChange={updateField}
        error={errors.email}
      />

      <PasswordInput
        id="register-password"
        name="password"
        label="Password"
        placeholder="Create a password"
        value={values.password}
        onChange={updateField}
        error={errors.password}
        hint="Use at least 8 characters. Add numbers and symbols for stronger security."
      />

      {values.password && (
        <div className="space-y-2">
          <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            <div className={`h-full rounded-full ${strength.width} ${strength.tone} transition-all`} />
          </div>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Password strength: {strength.label}</p>
        </div>
      )}

      <PasswordInput
        id="confirm-password"
        name="confirmPassword"
        label="Confirm password"
        placeholder="Repeat your password"
        value={values.confirmPassword}
        onChange={updateField}
        error={errors.confirmPassword}
      />

      <label className="flex items-start gap-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
        <input
          type="checkbox"
          name="terms"
          checked={values.terms}
          onChange={updateField}
          className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500 dark:border-slate-700 dark:bg-slate-900"
        />
        <span>I agree to the ResumePilot terms and privacy policy.</span>
      </label>
      {errors.terms && <p className="text-sm font-semibold text-rose-600 dark:text-rose-300">{errors.terms}</p>}

      {success && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-200">
          {success}
        </div>
      )}

      <Button type="submit" className="w-full" size="lg">
        Create account
      </Button>
    </form>
  );
}
