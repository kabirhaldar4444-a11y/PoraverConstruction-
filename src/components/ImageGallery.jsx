import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';

export default function ImageGallery({ title = 'Construction Sites, Automation & Testing Labs' }) {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  const categories = ['All', 'Projects', 'Automation', 'Facilities', 'R&D', 'Sustainability'];
  const items =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  return (
    <section className="vs-section vs-section--grey" aria-label="Visual Gallery">
      <div className="vs-container">
        <span className="vs-badge vs-badge--red">Media Gallery</span>
        <h2 className="vs-section__title">{title}</h2>

        <div className="vs-filter-bar" role="tablist" aria-label="Filter gallery">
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

        <div className="vs-gallery__grid">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="vs-gallery__item"
              onClick={() => setSelected(item)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="vs-gallery__img"
                loading="lazy"
              />
              <div className="vs-gallery__caption">{item.title}</div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="vs-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
        >
          <div className="vs-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <img src={selected.image} alt={selected.title} className="vs-lightbox__img" />
            <div className="vs-lightbox__bar">
              <div>
                <span className="vs-badge vs-badge--red">{selected.category}</span>
                <h4>{selected.title}</h4>
              </div>
              <button
                type="button"
                className="vs-header__icon-btn"
                aria-label="Close lightbox"
                onClick={() => setSelected(null)}
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

