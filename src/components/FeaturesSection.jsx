import { useState } from 'react';
import { ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { CERTIFICATIONS_DATA, FAQ_ITEMS } from '../data/siteData';

export default function FeaturesSection({ showFaq = true }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="vs-section" aria-label="Certifications and Technical FAQ">
      <div className="vs-container">
        <span className="vs-badge vs-badge--red">Quality &amp; Management</span>
        <h2 className="vs-section__title">Certified Quality, Energy &amp; Environmental Systems</h2>

        <div className="vs-stats-grid">
          {CERTIFICATIONS_DATA.map((cert) => (
            <article key={cert.code} className="vs-stat-card">
              <ShieldCheck size={28} color="#EB0000" />
              <p className="vs-stat-card__num">{cert.code}</p>
              <h3 className="vs-stat-card__label">{cert.title}</h3>
              <p>{cert.desc}</p>
            </article>
          ))}
        </div>

        {showFaq && (
          <div className="vs-section">
            <span className="vs-badge vs-badge--dark">Technical FAQ</span>
            <h2 className="vs-section__title">Frequently Asked Engineering Questions</h2>
            <div className="vs-accordion">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="vs-accordion__item">
                    <button
                      type="button"
                      className="vs-accordion__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </button>
                    {isOpen && <div className="vs-accordion__body">{item.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

