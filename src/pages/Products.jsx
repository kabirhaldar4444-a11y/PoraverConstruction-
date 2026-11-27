import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Download, FileText } from 'lucide-react';
import FeaturesSection from '../components/FeaturesSection';
import ConsultationBanner from '../components/ConsultationBanner';
import NewsSection from '../components/NewsSection';
import { PRODUCTS_DATA } from '../data/siteData';

export default function Products() {
  const { slug } = useParams();
  const activeProduct =
    PRODUCTS_DATA.find((p) => p.slug === slug) || PRODUCTS_DATA[0];
  const [downloadedId, setDownloadedId] = useState(null);

  const handleDatasheetDownload = (prod) => {
    const content = [
      `STRUCTONOVA Technical Data Sheet — ${prod.name}`,
      `Category: ${prod.badge}`,
      `Summary: ${prod.fullDesc}`,
      '',
      'Standard Construction Mixes:',
      ...prod.specs.map(
        (s) => `- ${s.fraction} | Dry Bulk Density: ${s.density} | Compressive Resistance: ${s.crush} | Thermal Conductivity: ${s.thermal}`
      ),
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${prod.slug}-technical-datasheet.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadedId(prod.id);
  };

  return (
    <>
      <section className="vs-page-hero">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Product Portfolio</span>
          <h1 className="vs-page-hero__title">
            {slug
              ? `${activeProduct.name} — ${activeProduct.badge}`
              : 'Engineered Lightweight Aggregates & Microspheres'}
          </h1>
          <p className="vs-page-hero__lead">{activeProduct.fullDesc}</p>

          <div className="vs-filter-bar vs-mt-3 vs-mb-0">
            {PRODUCTS_DATA.map((p) => (
              <Link
                key={p.id}
                to={`/products/${p.slug}`}
                className={`vs-filter-chip ${
                  p.slug === activeProduct.slug ? 'vs-filter-chip--active' : ''
                }`}
              >
                {p.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="vs-section">
        <div className="vs-container vs-split">
          <div>
            <span className="vs-badge vs-badge--dark">Technical Overview</span>
            <h2 className="vs-section__title">
              Key Material Advantages of {activeProduct.name}
            </h2>
            <p>{activeProduct.shortDesc}</p>
            <ul className="vs-red-bullets vs-mt-3">
              {activeProduct.benefits.map((b) => (
                <li key={b} className="vs-red-bullets__item">
                  {b}
                </li>
              ))}
            </ul>
            <div className="vs-btn-row">
              <button
                type="button"
                className="vs-btn vs-btn--primary"
                onClick={() => handleDatasheetDownload(activeProduct)}
              >
                {downloadedId === activeProduct.id ? (
                  <>
                    <Check size={18} /> Datasheet Downloaded
                  </>
                ) : (
                  <>
                    <Download size={18} /> Download Technical Datasheet
                  </>
                )}
              </button>
              <Link to="/contact" className="vs-btn vs-btn--outline">
                Request Lab Sample <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div>
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              className="vs-split__img"
            />
          </div>
        </div>
      </section>

      <section className="vs-section vs-section--grey">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Technical Data</span>
          <h2 className="vs-section__title">
            Standard Fractions &amp; Physical Specifications
          </h2>

          <div className="vs-table-wrap">
            <table className="vs-table">
              <thead>
                <tr>
                  <th>Grain Fraction / Grade</th>
                  <th>Loose Bulk Density</th>
                  <th>Crush Resistance</th>
                  <th>Thermal Conductivity (λ)</th>
                </tr>
              </thead>
              <tbody>
                {activeProduct.specs.map((row) => (
                  <tr key={row.fraction}>
                    <td>
                      <strong>{row.fraction}</strong>
                    </td>
                    <td>{row.density}</td>
                    <td>{row.crush}</td>
                    <td>{row.thermal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="vs-stats-grid vs-mt-4">
            {activeProduct.metrics.map((m) => (
              <div key={m.label} className="vs-stat-card">
                <p className="vs-stat-card__num">{m.value}</p>
                <p className="vs-stat-card__label">{m.label}</p>
              </div>
            ))}
            <div className="vs-stat-card">
              <FileText size={24} color="#EB0000" />
              <p className="vs-stat-card__num">EN 206</p>
              <p className="vs-stat-card__label">Structural Concrete &amp; Mortar Standard</p>
            </div>
          </div>
        </div>
      </section>

      <ConsultationBanner />
      <FeaturesSection />
      <NewsSection />
    </>
  );
}
