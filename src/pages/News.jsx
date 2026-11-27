import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import ContactSection from '../components/ContactSection';
import { NEWS_DATA } from '../data/siteData';

export default function News() {
  const { slug } = useParams();
  const [filter, setFilter] = useState('All');

  const activeArticle = slug ? NEWS_DATA.find((n) => n.slug === slug) : null;
  const categories = ['All', ...new Set(NEWS_DATA.map((n) => n.category))];
  const filtered =
    filter === 'All' ? NEWS_DATA : NEWS_DATA.filter((n) => n.category === filter);

  return (
    <>
      <section className="vs-page-hero">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">
            {activeArticle ? activeArticle.category : 'News & Research'}
          </span>
          <h1 className="vs-page-hero__title">
            {activeArticle ? activeArticle.title : 'News, Articles & Research Updates'}
          </h1>
          <p className="vs-page-hero__lead">
            {activeArticle
              ? `${activeArticle.date} — ${activeArticle.excerpt}`
              : 'Structural case studies, 3D construction milestones, precast expansions, and low-carbon building insights from STRUCTONOVA Group.'}
          </p>
        </div>
      </section>

      {activeArticle ? (
        <section className="vs-section">
          <div className="vs-container vs-split">
            <div>
              <Link to="/news" className="vs-arrow-link">
                <ArrowLeft size={16} /> Back to all articles
              </Link>
              <div className="vs-mt-3">
                {activeArticle.body.map((para) => (
                  <p key={para} className="vs-mt-2">
                    {para}
                  </p>
                ))}
              </div>
              <div className="vs-btn-row">
                <Link to="/contact" className="vs-btn vs-btn--primary">
                  Contact Author &amp; Engineering <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            <div>
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="vs-split__img"
              />
            </div>
          </div>
        </section>
      ) : (
        <section className="vs-section">
          <div className="vs-container">
            <div className="vs-filter-bar" role="tablist" aria-label="Filter news">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  className={`vs-filter-chip ${filter === cat ? 'vs-filter-chip--active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="vs-news-grid">
              {filtered.map((item) => (
                <article key={item.slug} className="vs-news-card">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="vs-news-card__img"
                    loading="lazy"
                  />
                  <div className="vs-news-card__body">
                    <div className="vs-news-card__meta">
                      <span className="vs-badge vs-badge--red">{item.category}</span>
                      <span>{item.date}</span>
                    </div>
                    <h2 className="vs-news-card__title">{item.title}</h2>
                    <p className="vs-news-card__excerpt">{item.excerpt}</p>
                    <Link to={`/news/${item.slug}`} className="vs-arrow-link">
                      Read article <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <ContactSection />
    </>
  );
}

