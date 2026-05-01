import AuthLayout from '../components/auth/AuthLayout.jsx';
import ForgotPasswordForm from '../components/auth/ForgotPasswordForm.jsx';

export default function ForgotPassword() {
  return (
    <AuthLayout
      eyebrow="Account recovery"
      title="Reset your password."
      description="Enter your email and ResumePilot will prepare reset instructions. This is a frontend-only demo flow."
      footerText="Need a new account?"
      footerLinkText="Register free"
      footerLinkTo="/register"
    >
      <ForgotPasswordForm />
    </AuthLayout>
  );
}
