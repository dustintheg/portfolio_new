import dynamic from 'next/dynamic';
import Link from 'next/link';
import { NavMenu } from '../components/NavMenu';
import { AiCampaignGrid, AppFeature, CoverGrid, CreativeList } from '../components/WorkGrid';
import { aiCampaignProjects, appProject, creativeProjects, coverProjects, physicalProjects } from '../data/projects';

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
          <NavMenu />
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

        <section className="content-section" aria-label="Cover Design">
          <div className="section-intro section-intro-label-only">
            <p className="eyebrow">02 / Cover Design</p>
          </div>
          <CoverGrid projects={coverProjects} />
          <div className="stream-stat" aria-label="300.000.000 oder mehr Streams">
            <p className="eyebrow">Gesamte Streams</p>
            <strong>300.000.000<span>+</span></strong>
            <span className="stream-stat-label">Millionen Streams</span>
          </div>
        </section>

        <section className="content-section" aria-label="Creatives">
          <div className="section-intro section-intro-label-only">
            <p className="eyebrow">03 / Creatives</p>
          </div>
          <CreativeList projects={creativeProjects} />
        </section>

        <section className="content-section" aria-label="AI Campaign">
          <div className="section-intro section-intro-label-only">
            <p className="eyebrow">04 / AI Campaign</p>
          </div>
          <AiCampaignGrid projects={aiCampaignProjects} />
        </section>

        <section className="content-section app-section" aria-label="AstroHabit App">
          <div className="subsection-heading"><span>App</span><span>05 / 01</span></div>
          <AppFeature project={appProject} />
        </section>

        <section className="content-section about-section" id="about" aria-labelledby="about-title">
          <div className="about-grid">
            <p className="eyebrow">06 / About</p>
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
          <p className="eyebrow">07 / Contact</p>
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
