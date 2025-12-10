import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ProjectAPI } from '../api/endpoints.js';
import { useAuth } from '../context/AuthContext.jsx';
import ProjectCard from '../components/ProjectCard.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const Dashboard = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      setError('');
      try {
        const { data } = await ProjectAPI.myProjects();
        setProjects(data.data);
      } catch (err) {
        setError(err.message || 'Failed to load your projects');
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section className="space-y-8">
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <p className="text-sm uppercase tracking-wide text-slate-400">Welcome</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">{user?.name}</h1>
        <p className="mt-2 text-sm text-slate-500">
          {user?.bio || 'Share your expertise and find collaborators across campuses.'}
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
          <span className="rounded-full bg-slate-100 px-3 py-1">{user?.university || 'University'}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1">
            Skills: {(user?.skills || []).join(', ') || 'TBD'}
          </span>
        </div>
        <div className="mt-6 flex gap-3">
          <Link
            to="/projects/create"
            className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            Create project
          </Link>
          <Link
            to="/explore"
            className="rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-700"
          >
            Explore public work
          </Link>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-900">My projects</h2>
          <span className="text-sm text-slate-500">{projects.length} active</span>
        </div>
        {error && (
          <div className="rounded-2xl bg-rose-50 p-4 text-center">
            <p className="text-sm text-rose-600">{error}</p>
          </div>
        )}
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : projects.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-6 text-center">
            <p className="text-sm text-slate-500">No projects yet. Kickstart your first collaboration!</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Dashboard;

