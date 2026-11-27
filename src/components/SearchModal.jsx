import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import {
  APPLICATIONS_DATA,
  INDUSTRIES_DATA,
  NEWS_DATA,
  PRODUCTS_DATA,
} from '../data/siteData';

export default function SearchModal({ onClose }) {
  const [query, setQuery] = useState('');

  const allEntries = useMemo(
    () => [
      ...PRODUCTS_DATA.map((p) => ({
        type: 'Product',
        title: p.name,
        subtitle: p.badge,
        to: `/products/${p.slug}`,
      })),
      ...APPLICATIONS_DATA.map((a) => ({
        type: 'Application',
        title: a.title,
        subtitle: a.category,
        to: `/applications/${a.slug}`,
      })),
      ...INDUSTRIES_DATA.map((i) => ({
        type: 'Industry',
        title: i.name,
        subtitle: i.summary,
        to: `/industries/${i.slug}`,
      })),
      ...NEWS_DATA.map((n) => ({
        type: 'News',
        title: n.title,
        subtitle: n.date,
        to: `/news/${n.slug}`,
      })),
    ],
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 6);
    return allEntries.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [allEntries, query]);

  return (
    <div
      className="vs-search-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Search site"
      onClick={onClose}
    >
      <div className="vs-search-modal__box" onClick={(e) => e.stopPropagation()}>
        <div className="vs-search-modal__top">
          <h3>Search STRUCTONOVA Building Systems</h3>
          <button
            type="button"
            className="vs-header__icon-btn"
            aria-label="Close search"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <input
          type="search"
          className="vs-form__input vs-form__input--bordered"
          placeholder="Search concrete systems, 3D print mortars, screeds, or case studies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />

        <div className="vs-search-modal__results">
          {results.length === 0 ? (
            <p>No matching building systems or articles found for &ldquo;{query}&rdquo;.</p>
          ) : (
            results.slice(0, 8).map((item) => (
              <Link
                key={`${item.type}-${item.to}`}
                to={item.to}
                onClick={onClose}
                className="vs-search-modal__item"
              >
                <div>
                  <span className="vs-badge vs-badge--red">{item.type}</span>
                  <h4>{item.title}</h4>
                  <p>{item.subtitle}</p>
                </div>
                <ArrowRight size={18} />
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

