import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Login = () => {
  const { register: authRegister, handleSubmit, formState } = useForm({
    defaultValues: { email: '', password: '' },
  });
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState('');

  const onSubmit = async (values) => {
    setError('');
    try {
      await login(values);
      const redirectTo = location.state?.from?.pathname || '/dashboard';
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="mx-auto max-w-lg rounded-3xl bg-white p-8 shadow-lg">
      <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
      <p className="mt-1 text-sm text-slate-500">Sign in to continue building with peers.</p>
      {error && <p className="mt-4 rounded-xl bg-rose-50 px-4 py-2 text-sm text-rose-600">{error}</p>}
      <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="text-sm font-medium text-slate-600" htmlFor="email">
            Email address
          </label>
          <input
            id="email"
            type="email"
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            {...authRegister('email', { required: true })}
            placeholder="you@university.edu"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-600" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            {...authRegister('password', { required: true })}
            placeholder="••••••••"
          />
        </div>
        <button
          type="submit"
          disabled={formState.isSubmitting}
          className="w-full rounded-2xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {formState.isSubmitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-500">
        New to CampusCollab?{' '}
        <Link to="/register" className="font-semibold text-brand">
          Create account
        </Link>
      </p>
      <p className="mt-2 text-center text-sm text-slate-500">
        <Link to="/forgot-password" className="font-semibold text-brand">
          Forgot password?
        </Link>
      </p>
    </section>
  );
};

export default Login;



