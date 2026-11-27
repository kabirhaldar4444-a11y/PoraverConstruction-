import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlignJustify,
  Anchor,
  ArrowLeft,
  ArrowRight,
  Box,
  Building2,
  CircleDot,
  Cpu,
  Flame,
  FlaskConical,
  Layers,
  LayoutGrid,
  Package,
  PaintBucket,
} from 'lucide-react';
import { APPLICATIONS_DATA } from '../data/siteData';

const ICON_MAP = {
  Layers,
  PaintBucket,
  Box,
  LayoutGrid,
  FlaskConical,
  AlignJustify,
  Flame,
  Building2,
  Cpu,
  CircleDot,
  Anchor,
  Package,
};

const PAGE_SIZE = 3;

export default function ApplicationsSection() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(APPLICATIONS_DATA.length / PAGE_SIZE);
  const visibleApps = APPLICATIONS_DATA.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  const handlePrev = () => setPage((p) => (p === 0 ? totalPages - 1 : p - 1));
  const handleNext = () => setPage((p) => (p === totalPages - 1 ? 0 : p + 1));

  return (
    <section className="vs-apps" id="applications" aria-label="Applications">
      <div className="vs-container">
        <div className="vs-apps__top">
          <div>
            <span className="vs-badge vs-badge--red">Applications</span>
            <h2 className="vs-apps__title">Solutions for Your Specific Application</h2>
          </div>

          <div className="vs-apps__controls">
            <button
              type="button"
              className="vs-circle-arrow"
              aria-label="Previous applications"
              onClick={handlePrev}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              className="vs-circle-arrow"
              aria-label="Next applications"
              onClick={handleNext}
            >
              <ArrowRight size={20} />
            </button>
            <Link to="/applications" className="vs-btn vs-btn--dark">
              View All <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="vs-apps__grid">
          {visibleApps.map((app) => {
            const IconComp = ICON_MAP[app.iconName] || Layers;
            return (
              <article key={app.slug} className="vs-apps__card">
                <div>
                  <div className="vs-apps__icon-box">
                    <IconComp size={28} />
                  </div>
                  <h3 className="vs-apps__card-title">{app.shortTitle}</h3>
                  <p className="vs-apps__card-desc">{app.summary}</p>
                </div>
                <Link to={`/applications/${app.slug}`} className="vs-arrow-link">
                  Learn more <ArrowRight size={16} />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="vs-slider-dots" role="tablist" aria-label="Application slider pages">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={page === idx}
              aria-label={`Page ${idx + 1}`}
              className={`vs-slider-dot ${page === idx ? 'vs-slider-dot--active' : ''}`}
              onClick={() => setPage(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

