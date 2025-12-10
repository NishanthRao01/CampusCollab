import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AuthAPI } from '../api/endpoints.js';
import { useAuth } from '../context/AuthContext.jsx';

const VerifyEmail = () => {
  const { register, handleSubmit, formState } = useForm({
    defaultValues: { email: '', token: '' },
  });
  const { refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [status, setStatus] = useState({ type: '', message: '' });
  const [verified, setVerified] = useState(false);

  const onSubmit = async (values) => {
    setStatus({ type: '', message: '' });
    try {
      await AuthAPI.verifyEmail(values);
      await refreshProfile();
      setStatus({ type: 'success', message: 'Email verified successfully!' });
      setVerified(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  };

  const handleResend = async (values) => {
    setStatus({ type: '', message: '' });
    try {
      await AuthAPI.resendVerification({ email: values.email });
      setStatus({ type: 'success', message: 'Verification email sent! Check your inbox.' });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  };

  return (
    <section className="mx-auto max-w-lg rounded-3xl bg-white p-8 shadow-lg">
      <h1 className="text-2xl font-bold text-slate-900">Verify your email</h1>
      <p className="mt-1 text-sm text-slate-500">Enter your email and verification token.</p>

      {status.message && (
        <div
          className={`mt-4 rounded-xl px-4 py-2 text-sm ${
            status.type === 'error' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {status.message}
        </div>
      )}

      {!verified ? (
        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label className="text-sm font-medium text-slate-600" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              type="email"
              className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              {...register('email', { required: true })}
              placeholder="you@university.edu"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600" htmlFor="token">
              Verification token
            </label>
            <input
              id="token"
              type="text"
              className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              {...register('token', { required: true })}
              placeholder="Enter the token from your email"
            />
          </div>
          <button
            type="submit"
            disabled={formState.isSubmitting}
            className="w-full rounded-2xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
          >
            {formState.isSubmitting ? 'Verifying...' : 'Verify email'}
          </button>
          <button
            type="button"
            onClick={handleSubmit(handleResend)}
            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Resend verification email
          </button>
        </form>
      ) : (
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-600">Your email has been verified! Redirecting...</p>
        </div>
      )}

      <p className="mt-4 text-center text-sm text-slate-500">
        <Link to="/dashboard" className="font-semibold text-brand">
          Back to dashboard
        </Link>
      </p>
    </section>
  );
};

export default VerifyEmail;

