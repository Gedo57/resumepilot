import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button.jsx';
import AuthInput from './AuthInput.jsx';
import { validateEmail } from '../../utils/validation.js';

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const nextError = validateEmail(email);
    setError(nextError);
    setSuccess('');

    if (!nextError) {
      setSuccess('Password reset instructions would be sent to this email in the production version.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <AuthInput
        id="reset-email"
        name="email"
        label="Email address"
        type="email"
        placeholder="ahmed@example.com"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          setError('');
          setSuccess('');
        }}
        error={error}
        hint="Enter the email connected to your ResumePilot account."
      />

      {success && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
          {success}
        </div>
      )}

      <Button type="submit" className="w-full" size="lg">
        Send reset link
      </Button>

      <p className="text-center text-sm font-medium text-slate-600">
        Remembered your password?{' '}
        <Link to="/login" className="font-bold text-brand-700 hover:text-brand-800">
          Back to login
        </Link>
      </p>
    </form>
  );
}
