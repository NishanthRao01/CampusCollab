import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AuthAPI } from '../api/endpoints.js';

const ResetPassword = () => {
  const { register, handleSubmit, formState } = useForm({
    defaultValues: { token: '', password: '', confirmPassword: '' },
  });
  const navigate = useNavigate();
  const [status, setStatus] = useState({ type: '', message: '' });

  const onSubmit = async (values) => {
    if (values.password !== values.confirmPassword) {
      setStatus({ type: 'error', message: 'Passwords do not match' });
      return;
    }
    if (values.password.length < 8) {
      setStatus({ type: 'error', message: 'Password must be at least 8 characters' });
      return;
    }

    setStatus({ type: '', message: '' });
    try {
      await AuthAPI.resetPassword({ token: values.token, password: values.password });
      setStatus({ type: 'success', message: 'Password reset successfully! Redirecting...' });
      setTimeout(() => navigate('/login'), 2000);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  };

  return (
    <section className="mx-auto max-w-lg rounded-3xl bg-white p-8 shadow-lg">
      <h1 className="text-2xl font-bold text-slate-900">Reset your password</h1>
      <p className="mt-1 text-sm text-slate-500">Enter your reset token and new password.</p>

      {status.message && (
        <div
          className={`mt-4 rounded-xl px-4 py-2 text-sm ${
            status.type === 'error' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {status.message}
        </div>
      )}

      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="text-sm font-medium text-slate-600" htmlFor="token">
            Reset token
          </label>
          <input
            id="token"
            type="text"
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            {...register('token', { required: true })}
            placeholder="Enter the token from your email"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600" htmlFor="password">
            New password
          </label>
          <input
            id="password"
            type="password"
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            {...register('password', { required: true, minLength: 8 })}
            placeholder="At least 8 characters"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600" htmlFor="confirmPassword">
            Confirm password
          </label>
          <input
            id="confirmPassword"
            type="password"
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            {...register('confirmPassword', { required: true })}
            placeholder="Confirm your password"
          />
        </div>
        <button
          type="submit"
          disabled={formState.isSubmitting}
          className="w-full rounded-2xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {formState.isSubmitting ? 'Resetting...' : 'Reset password'}
        </button>
      </form>

      <p className="mt-4 text-center text-sm text-slate-500">
        Need a reset token?{' '}
        <Link to="/forgot-password" className="font-semibold text-brand">
          Request one
        </Link>
      </p>
    </section>
  );
};

export default ResetPassword;

