import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ConsultationBanner from '../components/ConsultationBanner';
import { INDUSTRIES_DATA } from '../data/siteData';

export default function Industries() {
  const { slug } = useParams();
  const activeIndustry = slug
    ? INDUSTRIES_DATA.find((i) => i.slug === slug)
    : null;

  return (
    <>
      <section className="vs-page-hero">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Industries</span>
          <h1 className="vs-page-hero__title">
            {activeIndustry
              ? activeIndustry.name
              : 'Construction Technology Across 11 Building Sectors'}
          </h1>
          <p className="vs-page-hero__lead">
            {activeIndustry
              ? activeIndustry.summary
              : 'From commercial high-rise slabs and modular precast plants to 3D-printed housing and bridge rehabilitation, STRUCTONOVA systems build lighter, stronger structures.'}
          </p>
        </div>
      </section>

      {activeIndustry && (
        <section className="vs-section">
          <div className="vs-container vs-split">
            <div>
              <span className="vs-badge vs-badge--dark">Sector Highlights</span>
              <h2 className="vs-section__title">
                Why Leaders in {activeIndustry.name} Choose STRUCTONOVA
              </h2>
              <ul className="vs-red-bullets">
                {activeIndustry.highlights.map((h) => (
                  <li key={h} className="vs-red-bullets__item">
                    {h}
                  </li>
                ))}
              </ul>
              <div className="vs-btn-row">
                <Link to="/contact" className="vs-btn vs-btn--primary">
                  Consult Sector Specialist <ArrowRight size={18} />
                </Link>
                <Link to="/industries" className="vs-btn vs-btn--outline">
                  All Sectors
                </Link>
              </div>
            </div>
            <div className="vs-stat-card">
              <h3>Direct Material Pathways</h3>
              <p className="vs-my-2">
                Explore product specifications engineered for {activeIndustry.name}.
              </p>
              <Link to="/products" className="vs-arrow-link">
                Browse Product Lines <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="vs-section vs-section--grey">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Industry Directory</span>
          <h2 className="vs-section__title">Sectors We Serve</h2>

          <div className="vs-apps__grid">
            {INDUSTRIES_DATA.map((ind) => (
              <article key={ind.slug} className="vs-apps__card">
                <div>
                  <h3 className="vs-apps__card-title">{ind.name}</h3>
                  <p className="vs-apps__card-desc">{ind.summary}</p>
                </div>
                <Link to={`/industries/${ind.slug}`} className="vs-arrow-link">
                  Explore sector <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ConsultationBanner />
    </>
  );
}
