'use client';

import { useEffect, useState } from 'react';
import type { Project } from '../data/projects';

function CoverCard({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  if (!project.image || !project.external) return null;

  return (
    <article className="cover-card">
      <button className="cover-open" type="button" onClick={() => onOpen(project)} aria-label={project.title + ' vergrößern'}>
        <div className="cover-media">
          <img src={project.image} alt={project.title} width={1200} height={1200} loading="lazy" decoding="async" sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" />
        </div>
        <div className="cover-meta">
          <h3>{project.title}</h3>
          <span aria-hidden="true">↗</span>
        </div>
      </button>
    </article>
  );
}

export function CoverGrid({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    if (!selected) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [selected]);

  return (
    <>
      <div className="cover-grid">
        {projects.map((project) => (
          <CoverCard key={project.slug} project={project} onOpen={setSelected} />
        ))}
      </div>

      {selected && (
        <div
          className="cover-modal"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <div className="cover-modal-panel">
            <button className="cover-modal-close" type="button" onClick={() => setSelected(null)} aria-label="Cover schließen">
              ×
            </button>
            <div className="cover-modal-image">
              <img src={selected.image || ''} alt={selected.title} width={1600} height={1600} decoding="async" />
            </div>
            <div className="cover-modal-meta">
              <h3>{selected.title}</h3>
              <a href={selected.external || '#'} target="_blank" rel="noreferrer">
                Auf Spotify ansehen ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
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

export function AppFeature({ project }: { project: Project }) {
  return (
    <article className="app-feature">
      <div className="app-phone" aria-label="AstroHabit App Screenshot">
        <div className="app-phone-screen">
          {project.image && <img src={project.image} alt="AstroHabit App Screenshot" width={720} height={1280} loading="lazy" decoding="async" />}
        </div>
      </div>
      <div className="app-feature-copy">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p>AstroHabit ist eine Habit-Tracker-App, die ich selbst programmiert und im App Store veröffentlicht habe. Sie hilft dabei, Routinen aufzubauen, Fortschritte sichtbar zu machen und langfristig dranzubleiben.</p>
        {project.external && (
          <a className="text-link" href={project.external} target="_blank" rel="noreferrer">
            Im App Store ansehen <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  );
}
