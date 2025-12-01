import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import InviteModal from '../components/InviteModal.jsx';
import { ProjectAPI } from '../api/endpoints.js';
import { useAuth } from '../context/AuthContext.jsx';

const ProjectDetails = () => {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [exportStatus, setExportStatus] = useState('');
  const { user } = useAuth();
  const navigate = useNavigate();

  const fetchProject = useCallback(async () => {
    try {
      const { data } = await ProjectAPI.get(projectId);
      setProject(data.data.project);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchProject();
  }, [fetchProject]);

  const isOwner = project && user && project.owner?._id === user._id;

  const handleDelete = async () => {
    if (!confirm('Delete this project?')) return;
    try {
      await ProjectAPI.remove(projectId);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleExport = async () => {
    setExportStatus('Generating PDF...');
    try {
      const { data } = await ProjectAPI.exportPdf(projectId);
      setExportStatus('PDF ready. Opening...');
      window.open(data.data.pdf.url, '_blank');
    } catch (err) {
      setExportStatus(err.message);
    } finally {
      setTimeout(() => setExportStatus(''), 3000);
    }
  };

  if (loading) return <p className="text-sm text-slate-500">Loading project...</p>;
  if (error) return <p className="text-sm text-rose-600">{error}</p>;
  if (!project) return null;

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-wide text-slate-400">{project.university}</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">{project.title}</h1>
        <p className="mt-2 text-slate-600">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-500">
          {(project.tags || []).map((tag) => (
            <span key={tag} className="rounded-full bg-slate-100 px-3 py-1">
              {tag}
            </span>
          ))}
        </div>
        {isOwner && (
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => setInviteOpen(true)}
              className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white"
            >
              Invite collaborator
            </button>
            <button
              onClick={() => navigate(`/projects/${projectId}/edit`)}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600"
            >
              Delete
            </button>
            <button
              onClick={handleExport}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Export PDF
            </button>
            {exportStatus && <span className="text-sm text-slate-500">{exportStatus}</span>}
          </div>
        )}
      </div>

      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Overview</h2>
        <p className="mt-3 text-slate-600 whitespace-pre-line">{project.description}</p>
        <h3 className="mt-6 text-sm uppercase tracking-wide text-slate-400">Tech stack</h3>
        <div className="mt-2 flex flex-wrap gap-2 text-sm text-slate-500">
          {(project.techStack || []).map((stack) => (
            <span key={stack} className="rounded-full bg-slate-100 px-3 py-1">
              {stack}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold text-slate-900">Team</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <ProjectCard project={project} />
        </div>
      </div>

      {inviteOpen && <InviteModal projectId={projectId} onClose={() => setInviteOpen(false)} />}
    </section>
  );
};

export default ProjectDetails;

