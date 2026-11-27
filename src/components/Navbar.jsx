import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { APPLICATIONS_DATA, INDUSTRIES_DATA, PRODUCTS_DATA } from '../data/siteData';

const MENU_KEYS = [
  { key: 'products', label: 'Building Systems' },
  { key: 'industries', label: 'Sectors' },
  { key: 'applications', label: 'Applications' },
  { key: 'company', label: 'The Company' },
];

const COMPANY_LINKS = [
  { label: 'About STRUCTONOVA', desc: 'Leaders in structural & building technology', to: '/about' },
  { label: 'Low-Carbon Construction', desc: 'Verified concrete EPDs & circular aggregates', to: '/sustainability' },
  { label: 'Construction R&D Lab', desc: 'Mix-design engineering & structural testing', to: '/research' },
  { label: 'Engineering News', desc: 'Site case studies, 3D printing & standards', to: '/news' },
];

export default function Navbar({ activeMenu, setActiveMenu }) {
  const closeMenu = () => setActiveMenu(null);

  return (
    <nav className="vs-nav" aria-label="Main navigation">
      {MENU_KEYS.map((item) => {
        const isOpen = activeMenu === item.key;
        return (
          <div
            key={item.key}
            className="vs-nav__item"
            onMouseEnter={() => setActiveMenu(item.key)}
          >
            <button
              type="button"
              className={`vs-nav__trigger ${isOpen ? 'vs-nav__trigger--active' : ''}`}
              aria-expanded={isOpen}
              onClick={() => setActiveMenu(isOpen ? null : item.key)}
            >
              <span>{item.label}</span>
              <ChevronDown size={16} />
            </button>

            {isOpen && (
              <div className="vs-megamenu" role="region" aria-label={`${item.label} submenu`}>
                <div className="vs-megamenu__inner">
                  {item.key === 'products' && (
                    <div className="vs-megamenu__products">
                      {PRODUCTS_DATA.map((product) => (
                        <Link
                          key={product.id}
                          to={`/products/${product.slug}`}
                          onClick={closeMenu}
                          className="vs-megamenu__product-card"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="vs-megamenu__product-img"
                            loading="lazy"
                          />
                          <h4 className="vs-megamenu__product-title">{product.name}</h4>
                          <p className="vs-megamenu__product-desc">{product.badge}</p>
                          <span className="vs-btn vs-btn--white">
                            Discover {product.name} <ArrowRight size={16} />
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {item.key === 'industries' && (
                    <div className="vs-megamenu__industries">
                      {INDUSTRIES_DATA.map((ind) => (
                        <Link
                          key={ind.slug}
                          to={`/industries/${ind.slug}`}
                          onClick={closeMenu}
                          className="vs-megamenu__industry-link"
                        >
                          <span>{ind.name}</span>
                          <ArrowRight size={16} />
                        </Link>
                      ))}
                    </div>
                  )}

                  {item.key === 'applications' && (
                    <div className="vs-megamenu__apps-grid">
                      {APPLICATIONS_DATA.map((app) => (
                        <Link
                          key={app.slug}
                          to={`/applications/${app.slug}`}
                          onClick={closeMenu}
                          className="vs-megamenu__app-link"
                        >
                          <ArrowRight size={14} />
                          <span>{app.title}</span>
                        </Link>
                      ))}
                    </div>
                  )}

                  {item.key === 'company' && (
                    <div className="vs-megamenu__company-grid">
                      {COMPANY_LINKS.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          onClick={closeMenu}
                          className="vs-megamenu__product-card"
                        >
                          <h4 className="vs-megamenu__product-title">{link.label}</h4>
                          <p className="vs-megamenu__product-desc">{link.desc}</p>
                          <span className="vs-arrow-link vs-arrow-link--light">
                            Learn more <ArrowRight size={15} />
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}

                  <div className="vs-megamenu__footer-bar">
                    <Link to="/news" onClick={closeMenu} className="vs-arrow-link vs-arrow-link--light">
                      Latest News &amp; Research <ArrowRight size={16} />
                    </Link>
                    <Link to="/contact" onClick={closeMenu} className="vs-btn vs-btn--primary">
                      Contact Technical Team <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

