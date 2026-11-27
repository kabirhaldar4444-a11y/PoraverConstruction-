import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ConsultationBanner() {
  return (
    <section className="vs-consult" aria-label="Technical Formulation Consultation">
      <div className="vs-container">
        <div className="vs-consult__banner">
          <div className="vs-consult__left">
            <h2 className="vs-consult__title">
              Designing a structural concrete mix or facade system?
            </h2>
            <p className="vs-consult__desc">
              Need to meet target compressive class, thermal U-values, or robotic 3D extrusion
              rheology? Share your project specifications and our structural materials team will
              support your trial batch.
            </p>
            <Link to="/contact" className="vs-btn vs-btn--white">
              Consult Structural Engineers <ArrowRight size={18} />
            </Link>
          </div>

          <div className="vs-consult__right">
            <svg
              className="vs-consult__orb-svg"
              viewBox="0 0 240 240"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <circle cx="120" cy="120" r="96" stroke="#222931" strokeWidth="3" strokeDasharray="8 6" />
              <rect x="76" y="76" width="88" height="88" rx="14" fill="#FFFFFF" stroke="#EB0000" strokeWidth="4" />
              <line x1="76" y1="106" x2="164" y2="106" stroke="#E4E3E3" strokeWidth="4" />
              <line x1="76" y1="134" x2="164" y2="134" stroke="#E4E3E3" strokeWidth="4" />
              <circle cx="102" cy="120" r="8" fill="#EB0000" />
              <circle cx="138" cy="120" r="8" fill="#222931" />
            </svg>
            <p>EN 206 Mix Design &bull; 25 kg Site Trial Sacks</p>
          </div>
        </div>
      </div>
    </section>
  );
}

