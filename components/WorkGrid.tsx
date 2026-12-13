import Link from 'next/link';
import type { Project } from '../data/projects';

function CoverCard({ project }: { project: Project }) {
  if (!project.image || !project.external) return null;
  return (
    <article className="cover-card">
      <a href={project.external} target="_blank" rel="noreferrer">
        <div className="cover-media">
          <img src={project.image} alt={project.title} width={1200} height={1200} loading="lazy" />
        </div>
        <div className="cover-meta">
          <h3>{project.title}</h3>
          <span aria-hidden="true">↗</span>
        </div>
      </a>
    </article>
  );
}

export function CoverGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="cover-grid">
      {projects.map((project) => <CoverCard key={project.slug} project={project} />)}
    </div>
  );
}

function CreativeCard({ project }: { project: Project }) {
  if (!project.image) return null;

  return (
    <article className="creative-card">
      <div className="creative-media">
        <img src={project.image} alt={project.title} width={1273} height={1800} loading="lazy" />
      </div>
      <div className="creative-meta">
        <h3>{project.title}</h3>
        <span>{project.category}</span>
      </div>
    </article>
  );
}

export function CreativeList({ projects }: { projects: Project[] }) {
  return (
    <div className="creative-grid">
      {projects.map((project) => <CreativeCard key={project.slug} project={project} />)}
    </div>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const content = (
    <>
      <span className="list-number">{String(index + 1).padStart(2, '0')}</span>
      <span className="list-title">{project.title}</span>
      <span className="list-discipline">{project.category}</span>
      <span className="list-arrow" aria-hidden="true">↗</span>
    </>
  );

  if (project.external) {
    return <a className="project-row" href={project.external} target="_blank" rel="noreferrer">{content}</a>;
  }

  return <Link className="project-row" href={'/projects/' + project.slug}>{content}</Link>;
}

export function AppList({ project }: { project: Project }) {
  return (
    <div className="app-list">
      <ProjectRow project={project} index={0} />
    </div>
  );
}
