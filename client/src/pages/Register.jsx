import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Register = () => {
  const { register: formRegister, handleSubmit, formState } = useForm({
    defaultValues: { name: '', email: '', password: '', university: '' },
  });
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const onSubmit = async (values) => {
    setError('');
    try {
      await registerUser(values);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="mx-auto max-w-2xl rounded-3xl bg-white p-8 shadow-lg">
      <h1 className="text-2xl font-bold text-slate-900">Create your UniHub profile</h1>
      <p className="mt-1 text-sm text-slate-500">Connect with collaborators across universities.</p>
      {error && <p className="mt-4 rounded-xl bg-rose-50 px-4 py-2 text-sm text-rose-600">{error}</p>}
      <form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit(onSubmit)}>
        <div className="sm:col-span-1">
          <label className="text-sm font-medium text-slate-600">Full name</label>
          <input
            type="text"
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            {...formRegister('name', { required: true })}
            placeholder="Lena Ortiz"
          />
        </div>
        <div className="sm:col-span-1">
          <label className="text-sm font-medium text-slate-600">University</label>
          <input
            type="text"
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            {...formRegister('university', { required: true })}
            placeholder="Summit Tech"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-slate-600">Email address</label>
          <input
            type="email"
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            {...formRegister('email', { required: true })}
            placeholder="you@university.edu"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="text-sm font-medium text-slate-600">Password</label>
          <input
            type="password"
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            {...formRegister('password', { required: true, minLength: 8 })}
            placeholder="Create a strong password"
          />
        </div>
        <button
          type='submit'
          disabled={formState.isSubmitting}
          className="sm:col-span-2 mt-2 w-full rounded-2xl bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {formState.isSubmitting ? 'Creating...' : 'Create account'}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-500">
        Already part of UniHub?{' '}
        <Link to="/login" className="font-semibold text-brand">
          Sign in
        </Link>
      </p>
    </section>
  );
};

export default Register;

