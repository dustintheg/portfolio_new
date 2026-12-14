'use client';

import { useEffect, useRef, useState } from 'react';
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

function useMarqueeCarousel(direction: 1 | -1) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const stepRef = useRef(0);
  const initializedRef = useRef(false);

  const measure = () => {
    const track = trackRef.current;
    const card = track?.firstElementChild?.firstElementChild as HTMLElement | null;
    if (!card) return;

    const margin = Number.parseFloat(getComputedStyle(card).marginRight) || 24;
    stepRef.current = card.getBoundingClientRect().width + margin;
  };

  const applyPosition = () => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
  };

  const wrapCards = () => {
    const track = trackRef.current;
    const step = stepRef.current;
    if (!track || !step) return;

    if (direction === -1) {
      while (offsetRef.current <= -step) {
        const set = track.firstElementChild as HTMLElement | null;
        const firstCard = set?.firstElementChild;
        if (!set || !firstCard) break;
        set.appendChild(firstCard);
        offsetRef.current += step;
      }
    } else {
      while (offsetRef.current >= 0) {
        const set = track.firstElementChild as HTMLElement | null;
        const lastCard = set?.lastElementChild;
        if (!set || !lastCard) break;
        set.insertBefore(lastCard, set.firstElementChild);
        offsetRef.current -= step;
      }
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    const set = track?.firstElementChild as HTMLElement | null;
    if (!track || !set) return;

    measure();

    if (!initializedRef.current && direction === 1) {
      const lastCard = set.lastElementChild;
      if (lastCard) {
        set.insertBefore(lastCard, set.firstElementChild);
        offsetRef.current = -stepRef.current;
      }
    }
    initializedRef.current = true;
    applyPosition();

    const observer = new ResizeObserver(() => {
      measure();
      applyPosition();
    });
    observer.observe(set);

    let frame = 0;
    let lastTime = performance.now();

    const tick = (time: number) => {
      const delta = Math.min(time - lastTime, 32);
      lastTime = time;
      offsetRef.current += direction * delta * 0.035;
      wrapCards();
      applyPosition();
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [direction]);

  const navigate = (step: number) => {
    measure();
    offsetRef.current += direction * step * stepRef.current;
    wrapCards();
    applyPosition();
  };

  return { viewportRef, trackRef, navigate };
}

function CarouselControls({
  label,
  total,
  onNavigate
}: {
  label: string;
  total: number;
  onNavigate: (direction: number) => void;
}) {
  return (
    <div className="carousel-controls" aria-label={label + ' Navigation'}>
      <button type="button" onClick={() => onNavigate(-1)} aria-label="Vorherige Projekte">
        ←
      </button>
      <button type="button" onClick={() => onNavigate(1)} aria-label="Nächste Projekte">
        →
      </button>
    </div>
  );
}

function VisualCard({
  project,
  index,
  onOpen,
  cardClass,
  mediaClass,
  loading = 'lazy',
  duplicate = false,
  showExternalArrow = false
}: {
  project: Project;
  index: number;
  onOpen: (index: number) => void;
  cardClass: string;
  mediaClass: string;
  loading?: 'lazy' | 'eager';
  duplicate?: boolean;
  showExternalArrow?: boolean;
}) {
  if (!project.image) return null;

  return (
    <article className={cardClass}>
      <button
        className="gallery-open"
        type="button"
        tabIndex={duplicate ? -1 : undefined}
        onClick={() => onOpen(index)}
        aria-label={project.title + ' vergrößern'}
      >
        <div className={mediaClass}>
          <img
            src={project.image}
            alt={project.title}
            width={1273}
            height={1800}
            loading={loading}
            decoding="async"
            sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 28vw"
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

function ProjectCarousel({
  projects,
  label,
  cardClass,
  mediaClass,
  direction,
  showExternalArrow = false
}: {
  projects: Project[];
  label: string;
  cardClass: string;
  mediaClass: string;
  direction: 1 | -1;
  showExternalArrow?: boolean;
}) {
  const gallery = useGalleryState(projects);
  const carousel = useMarqueeCarousel(direction);

  const renderSet = (duplicate = false) => (
    <div className="carousel-set" aria-hidden={duplicate}>
      {projects.map((project, index) => (
        <VisualCard
          key={project.slug + (duplicate ? '-duplicate' : '')}
          project={project}
          index={index}
          onOpen={gallery.open}
          cardClass={cardClass}
          mediaClass={mediaClass}
          loading="eager"
          duplicate={duplicate}
          showExternalArrow={showExternalArrow}
        />
      ))}
    </div>
  );

  return (
    <>
      <div className={'carousel-viewport ' + cardClass.replace('-card', '-grid')} ref={carousel.viewportRef}>
        <div className="carousel-track" ref={carousel.trackRef}>
          {renderSet()}
        </div>
      </div>
      <CarouselControls label={label} total={projects.length} onNavigate={carousel.navigate} />
      <ImageLightbox
        items={projects}
        selectedIndex={gallery.selectedIndex}
        onClose={gallery.close}
        onNavigate={gallery.navigate}
      />
    </>
  );
}

export function CoverGrid({ projects }: { projects: Project[] }) {
  return (
    <ProjectCarousel
      projects={projects}
      label="Cover"
      cardClass="cover-card"
      mediaClass="cover-media"
      direction={-1}
      showExternalArrow
    />
  );
}

export function CreativeList({ projects }: { projects: Project[] }) {
  return (
    <ProjectCarousel
      projects={projects}
      label="Creatives"
      cardClass="creative-card"
      mediaClass="creative-media"
      direction={-1}
    />
  );
}

export function AiCampaignGrid({ projects }: { projects: Project[] }) {
  return (
    <ProjectCarousel
      projects={projects}
      label="AI Campaign"
      cardClass="ai-campaign-card"
      mediaClass="ai-campaign-media"
      direction={1}
    />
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
