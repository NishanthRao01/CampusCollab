import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthAPI } from '../api/endpoints.js';
import { useAuth } from '../context/AuthContext.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const Profile = () => {
  const { user, refreshProfile } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    university: '',
    bio: '',
    skills: '',
  });
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        university: user.university || '',
        bio: user.bio || '',
        skills: (user.skills || []).join(', '),
      });
      setLoading(false);
    }
  }, [user]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      const payload = {
        ...form,
        skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      };
      await AuthAPI.updateProfile(payload);
      await refreshProfile();
      setStatus({ type: 'success', message: 'Profile updated successfully!' });
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <section className="rounded-3xl bg-white p-8 shadow-sm">
      <header className="mb-6">
        <p className="text-sm uppercase tracking-wide text-slate-400">Profile</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">Update your profile</h1>
        <p className="mt-2 text-sm text-slate-500">Keep your information up to date.</p>
      </header>

      {status.message && (
        <div
          className={`mb-6 rounded-2xl px-4 py-3 text-sm ${
            status.type === 'error' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {status.message}
        </div>
      )}

      <form className="space-y-6" onSubmit={handleSubmit}>
        <div>
          <label className="text-sm font-medium text-slate-600" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            required
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            placeholder="Your full name"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-600" htmlFor="university">
            University
          </label>
          <input
            id="university"
            name="university"
            type="text"
            value={form.university}
            onChange={handleChange}
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            placeholder="Your university"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-600" htmlFor="bio">
            Bio
          </label>
          <textarea
            id="bio"
            name="bio"
            rows={4}
            value={form.bio}
            onChange={handleChange}
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            placeholder="Tell us about yourself..."
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-600" htmlFor="skills">
            Skills
          </label>
          <input
            id="skills"
            name="skills"
            type="text"
            value={form.skills}
            onChange={handleChange}
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            placeholder="React, Node.js, Design (comma-separated)"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
          >
            {submitting ? 'Saving...' : 'Save changes'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/dashboard')}
            className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
};

export default Profile;

