import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { APPLICATIONS_DATA, INDUSTRIES_DATA, PRODUCTS_DATA } from '../data/siteData';

export default function MobileMenu({ isOpen, onClose }) {
  const [openGroup, setOpenGroup] = useState('products');

  const toggleGroup = (key) => {
    setOpenGroup((prev) => (prev === key ? null : key));
  };

  return (
    <>
      {isOpen && (
        <div
          className="vs-mobile-backdrop"
          aria-hidden="true"
          onClick={onClose}
        />
      )}
      <aside
        className={`vs-mobile-drawer ${isOpen ? 'vs-mobile-drawer--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
      <div className="vs-mobile-drawer__group">
        <button
          type="button"
          className="vs-mobile-drawer__trigger"
          onClick={() => toggleGroup('products')}
        >
          <span>Building Systems</span>
          {openGroup === 'products' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {openGroup === 'products' && (
          <div className="vs-mobile-drawer__sublist">
            <Link to="/products" className="vs-mobile-drawer__link" onClick={onClose}>
              All Systems Overview
            </Link>
            {PRODUCTS_DATA.map((p) => (
              <Link
                key={p.id}
                to={`/products/${p.slug}`}
                className="vs-mobile-drawer__link"
                onClick={onClose}
              >
                {p.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="vs-mobile-drawer__group">
        <button
          type="button"
          className="vs-mobile-drawer__trigger"
          onClick={() => toggleGroup('industries')}
        >
          <span>Construction Sectors</span>
          {openGroup === 'industries' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {openGroup === 'industries' && (
          <div className="vs-mobile-drawer__sublist">
            <Link to="/industries" className="vs-mobile-drawer__link" onClick={onClose}>
              All Sectors
            </Link>
            {INDUSTRIES_DATA.map((ind) => (
              <Link
                key={ind.slug}
                to={`/industries/${ind.slug}`}
                className="vs-mobile-drawer__link"
                onClick={onClose}
              >
                {ind.name}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="vs-mobile-drawer__group">
        <button
          type="button"
          className="vs-mobile-drawer__trigger"
          onClick={() => toggleGroup('applications')}
        >
          <span>Applications</span>
          {openGroup === 'applications' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {openGroup === 'applications' && (
          <div className="vs-mobile-drawer__sublist">
            <Link to="/applications" className="vs-mobile-drawer__link" onClick={onClose}>
              All Applications
            </Link>
            {APPLICATIONS_DATA.slice(0, 8).map((app) => (
              <Link
                key={app.slug}
                to={`/applications/${app.slug}`}
                className="vs-mobile-drawer__link"
                onClick={onClose}
              >
                {app.title}
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="vs-mobile-drawer__group">
        <button
          type="button"
          className="vs-mobile-drawer__trigger"
          onClick={() => toggleGroup('company')}
        >
          <span>The Company</span>
          {openGroup === 'company' ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </button>
        {openGroup === 'company' && (
          <div className="vs-mobile-drawer__sublist">
            <Link to="/about" className="vs-mobile-drawer__link" onClick={onClose}>
              About STRUCTONOVA
            </Link>
            <Link to="/sustainability" className="vs-mobile-drawer__link" onClick={onClose}>
              Low-Carbon Construction
            </Link>
            <Link to="/research" className="vs-mobile-drawer__link" onClick={onClose}>
              Construction R&amp;D Lab
            </Link>
            <Link to="/news" className="vs-mobile-drawer__link" onClick={onClose}>
              News &amp; Articles
            </Link>
          </div>
        )}
      </div>

      <div className="vs-mobile-drawer__group">
        <Link to="/contact" className="vs-btn vs-btn--primary" onClick={onClose}>
          Contact Technical Consulting
        </Link>
      </div>
    </aside>
    </>
  );
}

