import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AuthAPI } from '../api/endpoints.js';

const ForgotPassword = () => {
  const { register, handleSubmit, formState } = useForm({
    defaultValues: { email: '' },
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = async (values) => {
    setStatus({ type: '', message: '' });
    try {
      await AuthAPI.forgotPassword(values);
      setStatus({
        type: 'success',
        message: 'If an account exists with this email, a password reset token has been sent.',
      });
      setSubmitted(true);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  };

  return (
    <section className="mx-auto max-w-lg rounded-3xl bg-white p-8 shadow-lg">
      <h1 className="text-2xl font-bold text-slate-900">Reset your password</h1>
      <p className="mt-1 text-sm text-slate-500">Enter your email to receive a reset token.</p>

      {status.message && (
        <div
          className={`mt-4 rounded-xl px-4 py-2 text-sm ${
            status.type === 'error' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {status.message}
        </div>
      )}

      {!submitted ? (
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
          <button
            type="submit"
            disabled={formState.isSubmitting}
            className="w-full rounded-2xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
          >
            {formState.isSubmitting ? 'Sending...' : 'Send reset token'}
          </button>
        </form>
      ) : (
        <div className="mt-6 space-y-4">
          <p className="text-sm text-slate-600">
            Check your email for the reset token, then use it on the reset password page.
          </p>
          <Link
            to="/reset-password"
            className="block w-full rounded-2xl bg-brand px-4 py-3 text-center text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Go to reset password
          </Link>
        </div>
      )}

      <p className="mt-4 text-center text-sm text-slate-500">
        Remember your password?{' '}
        <Link to="/login" className="font-semibold text-brand">
          Sign in
        </Link>
      </p>
    </section>
  );
};

export default ForgotPassword;

