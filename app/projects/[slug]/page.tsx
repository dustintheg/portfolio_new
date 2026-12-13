import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ObjectViewer } from '../../../components/ObjectViewer';
import { allProjects, getProject } from '../../../data/projects';

export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  if (!project) notFound();

  return (
    <main className="project-page site-shell">
      <Link className="back-link" href="/#work">← Back to work</Link>
      <div className="project-page-grid">
        <div>
          <p className="eyebrow">{project.category}</p>
          <h1>{project.title}</h1>
          {project.description && <p className="project-description">{project.description}</p>}
          {project.external && <a className="text-link" href={project.external} target="_blank" rel="noreferrer">Projekt öffnen <span aria-hidden="true">↗</span></a>}
        </div>
        <div className="project-page-media">
          {project.object ? <ObjectViewer variant={project.object} label={project.title} /> : project.image ? <img src={project.image} alt={project.title} width={1273} height={1800} /> : null}
        </div>
      </div>
      <Link className="next-project" href="/#work">Alle Arbeiten ansehen <span aria-hidden="true">↘</span></Link>
    </main>
  );
}