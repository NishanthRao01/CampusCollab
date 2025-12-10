import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import InviteModal from '../components/InviteModal.jsx';
import { ProjectAPI } from '../api/endpoints.js';
import { useAuth } from '../context/AuthContext.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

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

  const isOwner = project && user && user._id && (
    String(project.owner?._id || project.owner) === String(user._id)
  );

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
      const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';
      window.open(`${baseUrl.replace('/api', '')}${data.data.pdf.url}`, '_blank');
    } catch (err) {
      setExportStatus(err.message);
    } finally {
      setTimeout(() => setExportStatus(''), 3000);
    }
  };

  const [removingCollaborator, setRemovingCollaborator] = useState(false);

  const handleRemoveCollaborator = async (userId) => {
    if (!confirm('Remove this collaborator?')) return;
    setRemovingCollaborator(true);
    try {
      await ProjectAPI.removeCollaborator(projectId, userId);
      await fetchProject();
    } catch (err) {
      setError(err.message);
    } finally {
      setRemovingCollaborator(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }
  if (error) {
    return (
      <div className="rounded-3xl bg-rose-50 p-6 text-center">
        <p className="text-sm text-rose-600">{error}</p>
      </div>
    );
  }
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
          <div className="mt-6 flex flex-wrap gap-3 sm:flex-nowrap">
            <button
              onClick={() => setInviteOpen(true)}
              className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
              aria-label="Invite collaborator"
            >
              Invite collaborator
            </button>
            <button
              onClick={() => navigate(`/projects/${projectId}/edit`)}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              aria-label="Edit project"
            >
              Edit
            </button>
            <button
              onClick={handleDelete}
              className="rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50"
              aria-label="Delete project"
            >
              Delete
            </button>
            <button
              onClick={handleExport}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              aria-label="Export PDF"
            >
              Export PDF
            </button>
            {exportStatus && <span className="text-sm text-slate-500">{exportStatus}</span>}
          </div>
        )}
      </div>

      {project.screenshots && project.screenshots.length > 0 && (
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Screenshots</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.screenshots.map((screenshot, idx) => (
              <div key={idx} className="relative overflow-hidden rounded-xl">
                <img
                  src={screenshot.url}
                  alt={screenshot.label || `Screenshot ${idx + 1}`}
                  className="h-48 w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Overview</h2>
        <p className="mt-3 text-slate-600 whitespace-pre-line">{project.description || 'No description provided.'}</p>
        <h3 className="mt-6 text-sm uppercase tracking-wide text-slate-400">Tech stack</h3>
        <div className="mt-2 flex flex-wrap gap-2 text-sm text-slate-500">
          {(project.techStack || []).length > 0 ? (
            (project.techStack || []).map((stack) => (
              <span key={stack} className="rounded-full bg-slate-100 px-3 py-1">
                {stack}
              </span>
            ))
          ) : (
            <span className="text-slate-400">No tech stack specified</span>
          )}
        </div>
      </div>

      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h2 className="text-xl font-semibold text-slate-900">Team</h2>
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
            <div>
              <p className="font-medium text-slate-900">{project.owner?.name || 'Unknown'}</p>
              <p className="text-sm text-slate-500">{project.owner?.email || ''}</p>
              <p className="text-xs text-slate-400 mt-1">{project.owner?.university || ''}</p>
            </div>
            <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">Owner</span>
          </div>
          {project.collaborators && project.collaborators.length > 0 ? (
            project.collaborators.map((collab) => (
              <div key={collab._id || collab} className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                <div>
                  <p className="font-medium text-slate-900">{collab.name || 'Unknown'}</p>
                  <p className="text-sm text-slate-500">{collab.email || ''}</p>
                  <p className="text-xs text-slate-400 mt-1">{collab.university || ''}</p>
                </div>
                {isOwner && (
                  <button
                    onClick={() => handleRemoveCollaborator(collab._id || collab)}
                    disabled={removingCollaborator}
                    className="rounded-full border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50 disabled:opacity-60"
                  >
                    {removingCollaborator ? 'Removing...' : 'Remove'}
                  </button>
                )}
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-500">No collaborators yet</p>
          )}
        </div>
      </div>

      {inviteOpen && <InviteModal projectId={projectId} onClose={() => setInviteOpen(false)} />}
    </section>
  );
};

export default ProjectDetails;

