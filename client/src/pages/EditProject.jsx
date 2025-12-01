import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProjectAPI } from '../api/endpoints.js';

const EditProject = () => {
  const { projectId } = useParams();
  const [form, setForm] = useState({
    title: '',
    summary: '',
    description: '',
    visibility: 'public',
    tags: '',
    techStack: '',
  });
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ type: '', message: '' });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const { data } = await ProjectAPI.get(projectId);
        const project = data.data.project;
        setForm({
          title: project.title,
          summary: project.summary,
          description: project.description,
          visibility: project.visibility,
          tags: (project.tags || []).join(', '),
          techStack: (project.techStack || []).join(', '),
        });
      } catch (error) {
        setStatus({ type: 'error', message: error.message });
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [projectId]);

  const handleChange = (event) => setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });
    try {
      await ProjectAPI.update(projectId, form);
      navigate(`/projects/${projectId}`);
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    }
  };

  if (loading) {
    return <p className="text-sm text-slate-500">Loading project...</p>;
  }

  return (
    <section className="rounded-3xl bg-white p-8 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Edit project</h1>
      {status.message && (
        <p className={`mt-4 rounded-xl px-4 py-2 text-sm ${status.type === 'error' ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
          {status.message}
        </p>
      )}
      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        {['title', 'summary', 'description', 'tags', 'techStack'].map((field) => (
          <div key={field}>
            <label className="text-sm font-medium text-slate-600" htmlFor={field}>
              {field.charAt(0).toUpperCase() + field.slice(1)}
            </label>
            {field === 'description' || field === 'summary' ? (
              <textarea
                id={field}
                name={field}
                rows={field === 'description' ? 6 : 3}
                value={form[field]}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              />
            ) : (
              <input
                id={field}
                name={field}
                value={form[field]}
                onChange={handleChange}
                className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              />
            )}
          </div>
        ))}
        <div>
          <label className="text-sm font-medium text-slate-600">Visibility</label>
          <select
            name="visibility"
            value={form.visibility}
            onChange={handleChange}
            className="mt-1 w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm"
          >
            <option value="public">Public</option>
            <option value="private">Private</option>
          </select>
        </div>
        <button
          type="submit"
          className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Save changes
        </button>
      </form>
    </section>
  );
};

export default EditProject;

