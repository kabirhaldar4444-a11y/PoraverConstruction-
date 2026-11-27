import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NEWS_DATA } from '../data/siteData';

const PAGE_SIZE = 3;

export default function NewsSection() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(NEWS_DATA.length / PAGE_SIZE);
  const visibleNews = NEWS_DATA.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  return (
    <section className="vs-news-band" id="news" aria-label="News and Developments">
      <div className="vs-container">
        <div className="vs-news-band__top">
          <div className="vs-news-band__intro">
            <span className="vs-badge vs-badge--red">Engineering News</span>
            <h2 className="vs-news-band__title">Structures. Robotics. Site Innovation.</h2>
            <p>
              Stay updated on structural concrete breakthroughs, 3D mortar printing deployments,
              embodied-carbon benchmarks, and automated prefabrication projects.
            </p>
          </div>

          <div className="vs-apps__controls">
            <button
              type="button"
              className="vs-circle-arrow"
              aria-label="Previous news articles"
              onClick={() => setPage((p) => (p === 0 ? totalPages - 1 : p - 1))}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              type="button"
              className="vs-circle-arrow"
              aria-label="Next news articles"
              onClick={() => setPage((p) => (p === totalPages - 1 ? 0 : p + 1))}
            >
              <ArrowRight size={20} />
            </button>
            <Link to="/news" className="vs-btn vs-btn--outline">
              All News <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="vs-news-grid">
          {visibleNews.map((item) => (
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
                <h3 className="vs-news-card__title">{item.title}</h3>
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
  );
}

