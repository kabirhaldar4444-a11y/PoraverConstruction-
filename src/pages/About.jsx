import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import LocationsSection from '../components/LocationsSection';
import ImageGallery from '../components/ImageGallery';
import ContactSection from '../components/ContactSection';
import { HERO_DATA, TIMELINE_DATA } from '../data/siteData';

export default function About() {
  return (
    <>
      <section className="vs-page-hero">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">The Company</span>
          <h1 className="vs-page-hero__title">
            The STRUCTONOVA Group — Construction Technology from Schlüsselfeld
          </h1>
          <p className="vs-page-hero__lead">
            For over four decades, we have engineered lightweight structural concrete aggregates,
            thermal facade systems, and automated building mortars trusted on sites across Europe
            and North America.
          </p>
        </div>
      </section>

      <section className="vs-section">
        <div className="vs-container vs-split">
          <div>
            <span className="vs-badge vs-badge--dark">Our Story</span>
            <h2 className="vs-section__title">From Material Research to Modern Job Sites</h2>
            <p>
              Driven by founder Lukas Dennert’s principle of continuous structural curiosity,
              STRUCTONOVA evolved from an early lightweight-aggregate plant into an international
              construction technology group operating batching and R&amp;D campuses on both sides
              of the Atlantic.
            </p>
            <p className="vs-mt-2">
              Today, our corporate policy unites EN/ASTM mix consistency, low-carbon construction
              innovation, and direct collaboration with structural engineers and contractors.
            </p>
            <div className="vs-btn-row">
              <Link to="/sustainability" className="vs-btn vs-btn--primary">
                Low-Carbon Construction <ArrowRight size={18} />
              </Link>
              <Link to="/research" className="vs-btn vs-btn--outline">
                Construction R&amp;D Lab
              </Link>
            </div>
          </div>

          <div>
            <img
              src={HERO_DATA.visionImage}
              alt="STRUCTONOVA Structural Engineering Leadership"
              className="vs-split__img"
            />
          </div>
        </div>
      </section>

      <section className="vs-section vs-section--grey">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Milestones</span>
          <h2 className="vs-section__title">The STRUCTONOVA Construction Timeline</h2>

          <div className="vs-timeline">
            {TIMELINE_DATA.map((item) => (
              <article key={item.year} className="vs-timeline__card">
                <span className="vs-timeline__year">{item.year}</span>
                <h3>{item.title}</h3>
                <p className="vs-mt-1">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ImageGallery />
      <LocationsSection />
      <ContactSection />
    </>
  );
}
