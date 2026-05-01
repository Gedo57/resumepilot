import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout.jsx';
import Loader from '../components/ui/Loader.jsx';

const Home = lazy(() => import('../pages/Home.jsx'));
const Pricing = lazy(() => import('../pages/Pricing.jsx'));
const Login = lazy(() => import('../pages/Login.jsx'));
const Register = lazy(() => import('../pages/Register.jsx'));
const ForgotPassword = lazy(() => import('../pages/ForgotPassword.jsx'));
const Dashboard = lazy(() => import('../pages/Dashboard.jsx'));
const Builder = lazy(() => import('../pages/Builder.jsx'));
const Templates = lazy(() => import('../pages/Templates.jsx'));
const Checkout = lazy(() => import('../pages/Checkout.jsx'));
const NotFound = lazy(() => import('../pages/NotFound.jsx'));

export default function AppRouter() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
