import AuthLayout from '../components/auth/AuthLayout.jsx';
import RegisterForm from '../components/auth/RegisterForm.jsx';

export default function Register() {
  return (
    <AuthLayout
      eyebrow="Start free"
      title="Create your ResumePilot workspace."
      description="Set up a demo account flow with clean validation, password feedback, and SaaS-ready UI states."
      footerText="Already have an account?"
      footerLinkText="Log in"
      footerLinkTo="/login"
    >
      <RegisterForm />
    </AuthLayout>
  );
}
