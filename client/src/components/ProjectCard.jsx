import { Link } from 'react-router-dom';
import clsx from 'clsx';

const ProjectCard = ({ project }) => {
  const projectId = project._id || project.id;
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
        <span
          className={clsx(
            'rounded-full px-3 py-0.5 text-xs font-semibold',
            project.visibility === 'public'
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-amber-50 text-amber-700',
          )}
        >
          {project.visibility}
        </span>
      </div>
      <p className="mt-2 text-sm text-slate-600 line-clamp-2">{project.summary}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {(project.tags || []).slice(0, 3).map((tag) => (
          <span key={tag} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
        <span>{project.university}</span>
        <span>Team • {(project.collaborators || []).length + 1}</span>
      </div>
      <Link
        to={`/projects/${projectId}`}
        className="mt-4 rounded-full bg-slate-900 px-4 py-2 text-center text-sm font-medium text-white hover:bg-slate-800"
      >
        View project
      </Link>
    </article>
  );
};

export default ProjectCard;

