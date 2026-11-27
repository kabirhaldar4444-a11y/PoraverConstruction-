import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, Menu, Search, X, ChevronDown } from 'lucide-react';
import Navbar from './Navbar';
import MobileMenu from './MobileMenu';
import SearchModal from './SearchModal';

const LANGUAGES = ['EN-US', 'DE', 'FR', 'EN-UK'];

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [language, setLanguage] = useState('EN-US');
  const location = useLocation();

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
    setLangOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const isLocked = mobileOpen || searchOpen;
    document.body.classList.toggle('vs-body--locked', isLocked);
    return () => document.body.classList.remove('vs-body--locked');
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
        setMobileOpen(false);
        setLangOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);
      if (currentY > 180 && currentY > lastY && !activeMenu && !mobileOpen) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeMenu, mobileOpen]);

  return (
    <>
      <header
        className={`vs-header ${hidden ? 'vs-header--hidden' : ''} ${
          scrolled ? 'vs-header--scrolled' : ''
        }`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="vs-header__utility">
          <div className="vs-container vs-header__utility-inner">
            <Link to="/news" className="vs-header__utility-link">
              News
            </Link>
            <Link to="/contact" className="vs-header__utility-link">
              Contact
            </Link>
            <div className="vs-header__lang">
              <button
                type="button"
                className="vs-header__lang-btn"
                aria-expanded={langOpen}
                aria-label="Select region and language"
                onClick={() => setLangOpen((prev) => !prev)}
              >
                <Globe size={13} />
                <span>{language}</span>
                <ChevronDown size={13} />
              </button>
              {langOpen && (
                <div className="vs-header__lang-dropdown" role="menu">
                  {LANGUAGES.map((code) => (
                    <button
                      key={code}
                      type="button"
                      role="menuitem"
                      className={`vs-header__lang-option ${
                        language === code ? 'vs-header__lang-option--active' : ''
                      }`}
                      onClick={() => {
                        setLanguage(code);
                        setLangOpen(false);
                      }}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="vs-container vs-header__main">
          <Link to="/" className="vs-header__logo" aria-label="STRUCTONOVA Home">
            <svg
              className="vs-header__logo-mark"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="20" cy="20" r="18" fill="#EB0000" />
              <rect x="11" y="13" width="7" height="15" rx="1.5" fill="#FFFFFF" />
              <rect x="21" y="9" width="8" height="19" rx="1.5" fill="#FFFFFF" fillOpacity="0.9" />
            </svg>
            <span className="vs-header__logo-text">
              STRUCTONOVA<span className="vs-header__logo-dot">.</span>
            </span>
          </Link>

          <Navbar activeMenu={activeMenu} setActiveMenu={setActiveMenu} />

          <div className="vs-header__actions">
            <button
              type="button"
              className="vs-header__icon-btn"
              aria-label="Open site search"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={18} />
            </button>
            <button
              type="button"
              className="vs-header__icon-btn vs-header__burger"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
    </>
  );
}

