import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Mail, X } from 'lucide-react';
import { BRAND_INFO, FOOTER_COLUMNS } from '../data/siteData';

export default function Footer() {
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    if (!cookieModalOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setCookieModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cookieModalOpen]);

  return (
    <footer className="vs-footer">
      <div className="vs-container">
        <div className="vs-footer__grid">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="vs-footer__col-title">{col.title}</h3>
              <ul className="vs-footer__links">
                {col.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="vs-footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="vs-footer__bottom">
          <div className="vs-footer__legal">
            <span>&copy; {new Date().getFullYear()} {BRAND_INFO.groupName}</span>
            <Link to="/legal/imprint">Imprint</Link>
            <Link to="/legal/privacy">Privacy Policy</Link>
            <Link to="/legal/gtc">GTC</Link>
            <Link to="/legal/whistleblowing">Whistleblowing</Link>
            <button
              type="button"
              className="vs-footer__cookie-btn"
              onClick={() => setCookieModalOpen(true)}
            >
              Cookie Manager
            </button>
          </div>

          <div className="vs-footer__social">
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="vs-footer__social-link"
              aria-label="Email STRUCTONOVA"
            >
              <Mail size={18} />
            </a>
            <a
              href={BRAND_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="vs-footer__social-link"
              aria-label="STRUCTONOVA on LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </div>

      {cookieModalOpen && (
        <div
          className="vs-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Cookie Preferences"
          onClick={() => setCookieModalOpen(false)}
        >
          <div className="vs-search-modal__box" onClick={(e) => e.stopPropagation()}>
            <div className="vs-search-modal__top">
              <h3>Privacy &amp; Cookie Preferences</h3>
              <button
                type="button"
                className="vs-header__icon-btn"
                aria-label="Close cookie manager"
                onClick={() => setCookieModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <p>
              Essential session storage keeps site navigation and language preferences working.
              Optional analytics cookies help us improve technical documentation access.
            </p>
            <label className="vs-form__consent vs-form__consent--dark">
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              />
              <span>Allow aggregated technical documentation analytics</span>
            </label>
            <button
              type="button"
              className="vs-btn vs-btn--primary"
              onClick={() => setCookieModalOpen(false)}
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}

