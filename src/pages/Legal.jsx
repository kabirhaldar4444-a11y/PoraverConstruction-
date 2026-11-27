import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BRAND_INFO } from '../data/siteData';

const LEGAL_DOCS = {
  imprint: {
    title: 'Imprint & Corporate Information',
    paragraphs: [
      `${BRAND_INFO.groupName} — Structural Concrete & Building Systems Division, Bauwerkstraße 18, 96132 Schlüsselfeld, Germany.`,
      `Contact: ${BRAND_INFO.email} | Telephone: ${BRAND_INFO.phoneEU}.`,
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'We process contact and newsletter data exclusively to respond to technical inquiries, fulfill sample requests, and deliver requested material updates.',
      'No personal inquiry data is sold or transferred to third-party marketing brokers.',
    ],
  },
  gtc: {
    title: 'General Terms & Conditions of Sale',
    paragraphs: [
      'All bulk silo, big-bag, and pallet deliveries are governed by standard commercial Incoterms agreed upon order confirmation.',
      'Technical datasheet values represent laboratory averages; customers should verify suitability in their specific binder formulation.',
    ],
  },
  whistleblowing: {
    title: 'Compliance & Whistleblowing Channel',
    paragraphs: [
      'STRUCTONOVA maintains an independent integrity reporting channel for engineers, site contractors, suppliers, and partners.',
      'Reports regarding job-site safety, environmental compliance, or ethical governance are treated strictly confidentially.',
    ],
  },
};

export default function Legal() {
  const { type } = useParams();
  const doc = LEGAL_DOCS[type] || LEGAL_DOCS.imprint;

  return (
    <>
      <section className="vs-page-hero">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Legal</span>
          <h1 className="vs-page-hero__title">{doc.title}</h1>
        </div>
      </section>

      <section className="vs-section">
        <div className="vs-container">
          {doc.paragraphs.map((p) => (
            <p key={p} className="vs-mt-2">
              {p}
            </p>
          ))}
          <div className="vs-btn-row">
            <Link to="/" className="vs-btn vs-btn--outline">
              <ArrowLeft size={16} /> Return to Homepage
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

