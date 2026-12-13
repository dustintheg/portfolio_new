import Link from 'next/link';
import { ObjectViewer } from '../components/ObjectViewer';
import { ThemeToggle } from '../components/ThemeToggle';
import { WorkGrid } from '../components/WorkGrid';
import { appProject, creativeProjects, coverProjects, physicalProjects } from '../data/projects';

export default function HomePage() {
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
            <a className="text-link" href="#work">Ausgewählte Arbeiten <span aria-hidden="true">↘</span></a>
          </div>
          <ObjectViewer variant="award" label="Gold Award „Ordentlich“" />
        </section>

        <section className="content-section" id="work" aria-labelledby="work-title">
          <div className="section-intro">
            <p className="eyebrow">01 / Selected Work</p>
            <h2 id="work-title">Cover, Creatives<br />und physische Arbeiten.</h2>
            <p>Eine Auswahl aus über zehn Jahren Gestaltung.</p>
          </div>

          <div className="subsection">
            <div className="subsection-heading"><span>Cover</span><span>12 Arbeiten</span></div>
            <WorkGrid projects={coverProjects} />
          </div>

          <div className="subsection">
            <div className="subsection-heading"><span>Creatives</span><span>{creativeProjects.length} Arbeiten</span></div>
            <WorkGrid projects={creativeProjects} />
          </div>

          <div className="subsection physical-intro">
            <div className="subsection-heading"><span>Physische Arbeiten</span><span>02</span></div>
            <div className="physical-grid">
              {physicalProjects.map((project) => <WorkGrid key={project.slug} projects={[project]} />)}
            </div>
          </div>

          <div className="subsection app-section">
            <div className="subsection-heading"><span>App</span><span>01</span></div>
            <WorkGrid projects={[appProject]} />
          </div>
        </section>

        <section className="content-section about-section" id="about" aria-labelledby="about-title">
          <div className="section-intro">
            <p className="eyebrow">02 / About</p>
            <h2 id="about-title">Design mit Haltung<br />und eigener Handschrift.</h2>
          </div>
          <div className="about-grid">
            <p className="about-lede">Mein Name ist <strong>Dustin</strong>, ich bin 23 Jahre alt und Designer aus Leidenschaft. Ob Cover für Musik, Streetwear oder Goldplatten – ich liebe es, kreative Ideen visuell umzusetzen und einzigartige Designs zu erschaffen.</p>
            <div className="about-notes">
              <p>Seit über 10 Jahren designe ich bereits und habe dabei zahlreiche Kunden glücklich machen können.</p>
              <p className="eyebrow">Skills</p>
              <ul>
                <li>Cover Design</li>
                <li>Art Direction</li>
                <li>Packaging Design</li>
                <li>Creative Direction</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">03 / Contact</p>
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