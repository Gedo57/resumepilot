import AuthLayout from '../components/auth/AuthLayout.jsx';
import LoginForm from '../components/auth/LoginForm.jsx';

export default function Login() {
  return (
    <AuthLayout
      eyebrow="Welcome back"
      title="Log in to your ResumePilot account."
      description="Access your resume workspace, saved templates, and application-ready documents."
      footerText="Do not have an account?"
      footerLinkText="Create one"
      footerLinkTo="/register"
    >
      <LoginForm />
    </AuthLayout>
  );
}
