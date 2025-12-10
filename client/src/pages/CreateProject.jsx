import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FileUploader from '../components/FileUploader.jsx';
import { ProjectAPI } from '../api/endpoints.js';

const CreateProject = () => {
  const [form, setForm] = useState({
    title: '',
    summary: '',
    description: '',
    visibility: 'public',
    tags: '',
    techStack: '',
  });
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    // Client-side validation
    if (!form.title || form.title.trim().length < 3) {
      setStatus({ type: 'error', message: 'Title must be at least 3 characters long' });
      return;
    }
    if (!form.summary || form.summary.trim().length < 10) {
      setStatus({ type: 'error', message: 'Summary must be at least 10 characters long' });
      return;
    }
    
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      files.forEach((file) => formData.append('screenshots', file));
      await ProjectAPI.create(formData);
      navigate('/dashboard');
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="rounded-3xl bg-white p-8 shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-wide text-slate-400">Project</p>
          <h1 className="text-2xl font-bold text-slate-900">Create a new project</h1>
          <p className="text-sm text-slate-500">Share goals, stack, and invite collaborators.</p>
        </div>
      </header>
      {status.message && (
        <p
          className={`mt-4 rounded-2xl px-4 py-2 text-sm ${
            status.type === 'error' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'
          }`}
        >
          {status.message}
        </p>
      )}
      <form className="mt-8 grid gap-6 md:grid-cols-2" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-600" htmlFor="title">
              Title
            </label>
            <input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              minLength={3}
              maxLength={100}
              aria-describedby="title-help"
              className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              placeholder="Campus-wide designathon"
            />
            <p id="title-help" className="mt-1 text-xs text-slate-400">3-100 characters</p>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600" htmlFor="summary">
              Summary
            </label>
            <textarea
              id="summary"
              name="summary"
              rows={3}
              value={form.summary}
              onChange={handleChange}
              required
              minLength={10}
              maxLength={500}
              aria-describedby="summary-help"
              className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              placeholder="What are you building?"
            />
            <p id="summary-help" className="mt-1 text-xs text-slate-400">10-500 characters</p>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-600" htmlFor="visibility">
              Visibility
            </label>
            <select
              id="visibility"
              name="visibility"
              value={form.visibility}
              onChange={handleChange}
              className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm"
            >
              <option value="public">Public</option>
              <option value="private">Private</option>
            </select>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-slate-600" htmlFor="description">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={6}
              value={form.description}
              onChange={handleChange}
              className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              placeholder="Share milestones, expectations, resources..."
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-600" htmlFor="tags">
                Tags
              </label>
              <input
                id="tags"
                name="tags"
                value={form.tags}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm"
                placeholder="AI, EdTech"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-600" htmlFor="techStack">
                Tech stack
              </label>
              <input
                id="techStack"
                name="techStack"
                value={form.techStack}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm"
                placeholder="React, Node, MongoDB"
              />
            </div>
          </div>
          <FileUploader onChange={setFiles} />
        </div>
        <div className="md:col-span-2 flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
          >
            {submitting ? 'Publishing...' : 'Publish project'}
          </button>
        </div>
      </form>
    </section>
  );
};

export default CreateProject;

