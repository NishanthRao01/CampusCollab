import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ProjectAPI } from '../api/endpoints.js';
import FileUploader from '../components/FileUploader.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const EditProject = () => {
  const { projectId } = useParams();
  const { user } = useAuth();
  const [form, setForm] = useState({
    title: '',
    summary: '',
    description: '',
    visibility: 'public',
    tags: '',
    techStack: '',
  });
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProject = async () => {
      if (!user || !user._id) {
        setStatus({ type: 'error', message: 'Please log in to edit projects' });
        setLoading(false);
        setTimeout(() => navigate('/login'), 2000);
        return;
      }

      try {
        const { data } = await ProjectAPI.get(projectId);
        const project = data.data.project;
        
        // Check if user is the owner - handle both string and object IDs
        const ownerId = String(project.owner?._id || project.owner);
        const userId = String(user._id);
        const isOwner = ownerId === userId;
        
        if (!isOwner) {
          setStatus({ type: 'error', message: 'You are not authorized to edit this project' });
          setAuthorized(false);
          setTimeout(() => navigate(`/projects/${projectId}`), 2000);
          return;
        }
        
        setAuthorized(true);
        setForm({
          title: project.title || '',
          summary: project.summary || '',
          description: project.description || '',
          visibility: project.visibility || 'public',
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
  }, [projectId, user, navigate]);

  const handleChange = (event) => setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => formData.append(key, value));
      files.forEach((file) => formData.append('screenshots', file));
      await ProjectAPI.update(projectId, formData);
      navigate(`/projects/${projectId}`);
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

  if (!authorized) {
    return (
      <section className="rounded-3xl bg-white p-8 shadow-sm">
        <p className="text-sm text-rose-600">You are not authorized to edit this project.</p>
      </section>
    );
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
        <div>
          <label className="text-sm font-medium text-slate-600">Add Screenshots</label>
          <FileUploader onChange={setFiles} label="Upload additional screenshots" />
        </div>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
        >
          {submitting ? 'Saving...' : 'Save changes'}
        </button>
      </form>
    </section>
  );
};

export default EditProject;

