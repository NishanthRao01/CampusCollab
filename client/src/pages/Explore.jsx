import { useEffect, useState } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import { ProjectAPI } from '../api/endpoints.js';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

const defaultFilters = {
  q: '',
  university: '',
  tags: '',
  stack: '',
  visibility: 'public',
};

const Explore = () => {
  const [filters, setFilters] = useState(defaultFilters);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProjects = async (params = {}) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await ProjectAPI.list(params);
      setProjects(data.data);
    } catch (err) {
      setError(err.message || 'Failed to load projects');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects(defaultFilters);
  }, []);

  const handleChange = (event) => {
    setFilters((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    fetchProjects(filters);
  };

  return (
    <section className="space-y-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Explore public work</h1>
        <p className="mt-2 text-sm text-slate-500">Filter by university, stack, or tags.</p>
        <form className="mt-6 grid gap-4 md:grid-cols-5" onSubmit={handleSubmit}>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="filter-q">
              Search
            </label>
            <input
              id="filter-q"
              name="q"
              value={filters.q}
              onChange={handleChange}
              placeholder="Search projects"
              className="rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="filter-university">
              University
            </label>
            <input
              id="filter-university"
              name="university"
              value={filters.university}
              onChange={handleChange}
              placeholder="Summit Tech"
              className="rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="filter-tags">
              Tags
            </label>
            <input
              id="filter-tags"
              name="tags"
              value={filters.tags}
              onChange={handleChange}
              placeholder="AI, Design, Health"
              className="rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="filter-stack">
              Tech stack
            </label>
            <input
              id="filter-stack"
              name="stack"
              value={filters.stack}
              onChange={handleChange}
              placeholder="React, Node"
              className="rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500" htmlFor="filter-visibility">
              Visibility
            </label>
            <div className="flex gap-2">
              <select
                id="filter-visibility"
                name="visibility"
                value={filters.visibility}
                onChange={handleChange}
                className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm focus:border-brand focus:outline-none"
              >
                <option value="public">Public</option>
                <option value="private">Private</option>
              </select>
              <button
                type="submit"
                className="shrink-0 rounded-2xl bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                Apply
              </button>
            </div>
          </div>
        </form>
      </div>

      {error && (
        <div className="rounded-3xl bg-rose-50 p-6 text-center">
          <p className="text-sm text-rose-600">{error}</p>
        </div>
      )}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <>
          {projects.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project._id} project={project} />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
              <p className="text-sm text-slate-500">No projects found. Try adjusting your search filters.</p>
            </div>
          )}
        </>
      )}
    </section>
  );
};

export default Explore;

