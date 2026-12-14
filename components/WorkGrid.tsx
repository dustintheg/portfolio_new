'use client';

import { useEffect, useState } from 'react';
import type { Project } from '../data/projects';

function ImageLightbox({
  items,
  selectedIndex,
  onClose,
  onNavigate
}: {
  items: Project[];
  selectedIndex: number | null;
  onClose: () => void;
  onNavigate: (direction: number) => void;
}) {
  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onNavigate(-1);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNavigate(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onNavigate, selectedIndex]);

  if (selectedIndex === null) return null;

  const item = items[selectedIndex];
  if (!item) return null;

  return (
    <div
      className="cover-modal"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button className="gallery-arrow gallery-arrow-left" type="button" onClick={() => onNavigate(-1)} aria-label="Vorheriges Bild">
        <span aria-hidden="true">←</span>
      </button>
      <div className="cover-modal-panel">
        <button className="cover-modal-close" type="button" onClick={onClose} aria-label="Bild schließen">
          ×
        </button>
        <div className="cover-modal-image">
          {item.image && <img src={item.image} alt={item.title} width={1600} height={1600} decoding="async" />}
        </div>
        <div className="cover-modal-meta">
          <div>
            <h3>{item.title}</h3>
            <span className="gallery-count">{selectedIndex + 1} / {items.length}</span>
          </div>
          {item.external && (
            <a href={item.external} target="_blank" rel="noreferrer">
              Auf Spotify ansehen ↗
            </a>
          )}
        </div>
      </div>
      <button className="gallery-arrow gallery-arrow-right" type="button" onClick={() => onNavigate(1)} aria-label="Nächstes Bild">
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}

function useGalleryState(items: Project[]) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const open = (index: number) => setSelectedIndex(index);
  const close = () => setSelectedIndex(null);
  const navigate = (direction: number) => {
    setSelectedIndex((current) => {
      if (current === null) return current;
      return (current + direction + items.length) % items.length;
    });
  };

  return { selectedIndex, open, close, navigate };
}

function VisualCard({
  project,
  index,
  onOpen,
  cardClass,
  mediaClass,
  showExternalArrow = false
}: {
  project: Project;
  index: number;
  onOpen: (index: number) => void;
  cardClass: string;
  mediaClass: string;
  showExternalArrow?: boolean;
}) {
  if (!project.image) return null;

  return (
    <article className={cardClass}>
      <button className="gallery-open" type="button" onClick={() => onOpen(index)} aria-label={project.title + ' vergrößern'}>
        <div className={mediaClass}>
          <img
            src={project.image}
            alt={project.title}
            width={1273}
            height={1800}
            loading="lazy"
            decoding="async"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>
        <div className={cardClass + '-meta'}>
          <h3>{project.title}</h3>
          {showExternalArrow ? <span aria-hidden="true">↗</span> : <span>{project.category}</span>}
        </div>
      </button>
    </article>
  );
}

export function CoverGrid({ projects }: { projects: Project[] }) {
  const gallery = useGalleryState(projects);

  return (
    <>
      <div className="cover-grid">
        {projects.map((project, index) => (
          <VisualCard
            key={project.slug}
            project={project}
            index={index}
            onOpen={gallery.open}
            cardClass="cover-card"
            mediaClass="cover-media"
            showExternalArrow
          />
        ))}
      </div>
      <ImageLightbox
        items={projects}
        selectedIndex={gallery.selectedIndex}
        onClose={gallery.close}
        onNavigate={gallery.navigate}
      />
    </>
  );
}

export function CreativeList({ projects }: { projects: Project[] }) {
  const gallery = useGalleryState(projects);

  return (
    <>
      <div className="creative-grid">
        {projects.map((project, index) => (
          <VisualCard
            key={project.slug}
            project={project}
            index={index}
            onOpen={gallery.open}
            cardClass="creative-card"
            mediaClass="creative-media"
          />
        ))}
      </div>
      <ImageLightbox
        items={projects}
        selectedIndex={gallery.selectedIndex}
        onClose={gallery.close}
        onNavigate={gallery.navigate}
      />
    </>
  );
}

export function AiCampaignGrid({ projects }: { projects: Project[] }) {
  const gallery = useGalleryState(projects);

  return (
    <>
      <div className="ai-campaign-grid">
        {projects.map((project, index) => (
          <VisualCard
            key={project.slug}
            project={project}
            index={index}
            onOpen={gallery.open}
            cardClass="ai-campaign-card"
            mediaClass="ai-campaign-media"
          />
        ))}
      </div>
      <ImageLightbox
        items={projects}
        selectedIndex={gallery.selectedIndex}
        onClose={gallery.close}
        onNavigate={gallery.navigate}
      />
    </>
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
        <img
          className="app-logo"
          src="/portfolio_new/assets/images/AstroHabitsLogo.png"
          alt="AstroHabit"
          width={720}
          height={260}
          loading="lazy"
          decoding="async"
        />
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
