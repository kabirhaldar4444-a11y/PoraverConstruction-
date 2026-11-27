import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/siteData';

export default function ProductsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PRODUCTS_DATA[activeIndex];

  return (
    <section className="vs-products" id="products" aria-label="Product Portfolio">
      <div className="vs-container">
        <div className="vs-products__header">
          <div>
            <span className="vs-badge vs-badge--red">Building Systems</span>
            <h2 className="vs-products__heading">Engineered Construction Technology Lines</h2>
          </div>

          <div className="vs-products__tabs" role="tablist" aria-label="Select product line">
            {PRODUCTS_DATA.map((prod, idx) => (
              <button
                key={prod.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`vs-products__tab ${
                  idx === activeIndex ? 'vs-products__tab--active' : ''
                }`}
                onClick={() => setActiveIndex(idx)}
              >
                {prod.name}
              </button>
            ))}
          </div>
        </div>

        <div className="vs-products__stage" role="tabpanel">
          <div className="vs-products__bubble-deco" aria-hidden="true" />

          <div className="vs-products__visual-wrap">
            <img
              src={current.image}
              alt={`${current.name} ${current.badge}`}
              className="vs-products__visual"
            />
            <span className="vs-products__tag-pill">{current.badge}</span>
          </div>

          <div>
            <span className="vs-badge vs-badge--light">EN &amp; ASTM Certified</span>
            <h3 className="vs-products__info-title">{current.name}</h3>
            <p className="vs-products__info-desc">{current.shortDesc}</p>

            <div className="vs-products__metrics">
              {current.metrics.map((m) => (
                <div key={m.label}>
                  <span className="vs-products__metric-val">{m.value}</span>
                  <span className="vs-products__metric-lbl">{m.label}</span>
                </div>
              ))}
            </div>

            <Link to={`/products/${current.slug}`} className="vs-btn vs-btn--white">
              Discover {current.name} <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <div className="vs-products__grid">
          {PRODUCTS_DATA.map((prod, idx) => (
            <button
              key={prod.id}
              type="button"
              className={`vs-products__card ${
                idx === activeIndex ? 'vs-products__card--active' : ''
              }`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="vs-badge vs-badge--outline">{prod.badge}</span>
              <h4>{prod.name}</h4>
              <p>{prod.metrics[0].value}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

