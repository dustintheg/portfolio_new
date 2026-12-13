import Link from 'next/link';
import type { Project } from '../data/projects';

function CardImage({ project }: { project: Project }) {
  if (!project.image) return null;
  const isCreative = project.kind === 'creative';
  return (
    <img
      src={project.image}
      alt={project.title}
      width={isCreative ? 1273 : 1200}
      height={isCreative ? 1800 : 1200}
      loading="lazy"
    />
  );
}

function CardLink({ project, children }: { project: Project; children: React.ReactNode }) {
  if (project.external) {
    return <a href={project.external} target="_blank" rel="noreferrer">{children}</a>;
  }
  return <Link href={'/projects/' + project.slug}>{children}</Link>;
}

export function WorkCard({ project }: { project: Project }) {
  return (
    <article className={'project-card project-' + project.kind}>
      <CardLink project={project}>
        <div className="project-media">
          {project.image ? <CardImage project={project} /> : <div className="project-media-placeholder"><span>3D object</span></div>}
        </div>
        <div className="project-card-meta">
          <h3>{project.title}</h3>
          <p>{project.category}</p>
        </div>
      </CardLink>
    </article>
  );
}

export function WorkGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="work-grid">
      {projects.map((project) => <WorkCard key={project.slug} project={project} />)}
    </div>
  );
}