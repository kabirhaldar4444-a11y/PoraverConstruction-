import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ConsultationBanner from '../components/ConsultationBanner';
import { APPLICATIONS_DATA } from '../data/siteData';

export default function Applications() {
  const { slug } = useParams();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const activeApp = slug
    ? APPLICATIONS_DATA.find((a) => a.slug === slug)
    : null;

  const categories = ['All', ...new Set(APPLICATIONS_DATA.map((a) => a.category))];
  const filtered =
    selectedCategory === 'All'
      ? APPLICATIONS_DATA
      : APPLICATIONS_DATA.filter((a) => a.category === selectedCategory);

  return (
    <>
      <section className="vs-page-hero">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">
            {activeApp ? activeApp.category : 'Applications'}
          </span>
          <h1 className="vs-page-hero__title">
            {activeApp
              ? activeApp.shortTitle
              : 'Solutions for Every Formulation Challenge'}
          </h1>
          <p className="vs-page-hero__lead">
            {activeApp
              ? activeApp.summary
              : 'Discover how lightweight structural aggregates, thermal plasters, and robotic 3D printing mortars accelerate construction schedules and improve building performance.'}
          </p>
        </div>
      </section>

      {activeApp && (
        <section className="vs-section">
          <div className="vs-container vs-split">
            <div>
              <span className="vs-badge vs-badge--dark">Application Engineering</span>
              <h2 className="vs-section__title">{activeApp.title}</h2>
              <p>{activeApp.details}</p>
              <ul className="vs-plus-list vs-mt-3">
                <li className="vs-plus-list__item">
                  Predictable particle size grading for automated mixing and pumping
                </li>
                <li className="vs-plus-list__item">
                  Significant density reduction without compromising mechanical strength
                </li>
                <li className="vs-plus-list__item">
                  Alkali-resistant, non-combustible mineral matrix (Class A1)
                </li>
              </ul>
              <div className="vs-btn-row">
                <Link to="/contact" className="vs-btn vs-btn--primary">
                  Discuss Your Formulation <ArrowRight size={18} />
                </Link>
                <Link to="/applications" className="vs-btn vs-btn--outline">
                  All Applications
                </Link>
              </div>
            </div>

            <div className="vs-stat-card">
              <h3>Recommended Product Grades</h3>
              <p className="vs-my-2">
                Depending on layer thickness and binder rheology, our engineers typically pair{' '}
                <strong>{activeApp.title}</strong> formulations with:
              </p>
              <div className="vs-link-stack">
                <Link to="/products/structolite" className="vs-arrow-link">
                  STRUCTOLITE® (LC20 – LC50) <ArrowRight size={16} />
                </Link>
                <Link to="/products/thermorender" className="vs-arrow-link">
                  THERMORENDER® Facades <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="vs-section vs-section--grey">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Explore Matrix</span>
          <h2 className="vs-section__title">All Application Areas</h2>

          <div className="vs-filter-bar" role="tablist" aria-label="Filter applications">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                className={`vs-filter-chip ${
                  selectedCategory === cat ? 'vs-filter-chip--active' : ''
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="vs-apps__grid">
            {filtered.map((app) => (
              <article key={app.slug} className="vs-apps__card">
                <div>
                  <span className="vs-badge vs-badge--outline">{app.category}</span>
                  <h3 className="vs-apps__card-title vs-mt-2">{app.title}</h3>
                  <p className="vs-apps__card-desc">{app.summary}</p>
                </div>
                <Link to={`/applications/${app.slug}`} className="vs-arrow-link">
                  Technical details <ArrowRight size={16} />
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
