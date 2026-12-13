import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ThemeToggle } from '../components/ThemeToggle';
import { AppList, CoverGrid, CreativeList } from '../components/WorkGrid';
import { appProject, creativeProjects, coverProjects, physicalProjects } from '../data/projects';

const ObjectViewer = dynamic(
  () => import('../components/ObjectViewer').then((module) => module.ObjectViewer),
  {
    ssr: false,
    loading: () => <div className="viewer-shell viewer-loading">3D-Ansicht wird geladen</div>
  }
);

export default function HomePage() {
  const award = physicalProjects[0];
  const box = physicalProjects[1];

  return (
    <div className="site-shell">
      <header className="site-header">
        <nav className="site-nav" aria-label="Hauptnavigation">
          <Link className="wordmark" href="/">Dustin Seehawer</Link>
          <div className="nav-links">
            <Link href="#work">Work</Link>
            <Link href="#about">About</Link>
            <Link href="#contact">Contact</Link>
            <ThemeToggle />
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">Portfolio / Visual Designer</p>
            <h1 id="hero-title">Dustin<br />Seehawer</h1>
            <p className="hero-lede">Cover für Musik, Streetwear und physische Designarbeiten mit einer klaren, eigenständigen Bildsprache.</p>
          </div>
        </section>

        <section className="content-section physical-section" id="work" aria-label="Physical Work">
          <div className="physical-objects-grid">
            <div className="physical-object-card">
              <ObjectViewer variant="award" label={award.title} />
            </div>
            <div className="physical-object-card">
              <ObjectViewer variant="box" label={box.title} />
            </div>
          </div>
        </section>

        <section className="content-section" aria-labelledby="covers-title">
          <div className="section-intro cover-section-intro">
            <p className="eyebrow">02 / Cover Design</p>
            <p>Covergestaltung für Musik und Releases.</p>
          </div>
          <h2 id="covers-title" className="sr-only">Cover Design</h2>
          <CoverGrid projects={coverProjects} />
        </section>

        <section className="content-section" aria-labelledby="creatives-title">
          <div className="section-intro">
            <p className="eyebrow">03 / Creatives</p>
            <h2 id="creatives-title">Identitäten, Kampagnen<br />und Editorials.</h2>
            <p>Ausgewählte Arbeitsproben aus visueller Gestaltung und Art Direction.</p>
          </div>
          <CreativeList projects={creativeProjects} />
          <div className="app-block">
            <div className="subsection-heading"><span>App</span><span>04 / 01</span></div>
            <AppList project={appProject} />
          </div>
        </section>

        <section className="content-section about-section" id="about" aria-labelledby="about-title">
          <div className="about-grid">
            <p className="eyebrow">04 / About</p>
            <div>
              <h2 id="about-title">Design mit Haltung<br />und eigener Handschrift.</h2>
              <p className="about-lede">Mein Name ist <strong>Dustin</strong>, ich bin 23 Jahre alt und Designer aus Leidenschaft. Ob Cover für Musik, Streetwear oder Goldplatten – ich liebe es, kreative Ideen visuell umzusetzen und einzigartige Designs zu erschaffen. Seit über 10 Jahren designe ich bereits und habe dabei zahlreiche Kunden glücklich machen können.</p>
              <div className="about-skills">
                <p className="eyebrow">Skills</p>
                <ul>
                  <li>Cover Design</li>
                  <li>Art Direction</li>
                  <li>Packaging Design</li>
                  <li>Creative Direction</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">05 / Contact</p>
          <h2 id="contact-title">Lass uns etwas<br />Eigenes gestalten.</h2>
          <a className="contact-email" href="mailto:dustinseehawer@icloud.com">dustinseehawer@icloud.com</a>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 Dustin Seehawer</span>
        <a href="#hero-title">Back to top ↑</a>
      </footer>
    </div>
  );
}
