import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FeaturesSection from '../components/FeaturesSection';
import ContactSection from '../components/ContactSection';
import sustainabilityConstructionImg from '../assets/images/sustainability-construction.jpg';
import facilityPrefabEuImg from '../assets/images/facility-prefab-eu.jpg';

const SUSTAINABILITY_KPIS = [
  { num: '-35%', label: 'Structural Dead Load Reduction in Floor Slabs' },
  { num: '-34%', label: 'Embodied Carbon (EPD) Cut Since 2012' },
  { num: 'A1', label: 'Non-Combustible Mineral Fire Safety Class' },
  { num: 'ISO 50001', label: 'Audited Precast & Batching Energy Efficiency' },
];

export default function Sustainability() {
  return (
    <>
      <section className="vs-page-hero">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Low-Carbon Construction</span>
          <h1 className="vs-page-hero__title">
            Decarbonizing Concrete, Modular Precast &amp; Building Envelopes
          </h1>
          <p className="vs-page-hero__lead">
            Sustainable architecture begins with lighter structural spans, circular recycled
            aggregates, and high-efficiency thermal envelopes that cut operational and embodied
            energy.
          </p>
        </div>
      </section>

      <section className="vs-section">
        <div className="vs-container vs-split">
          <div>
            <span className="vs-badge vs-badge--dark">Circular Construction</span>
            <h2 className="vs-section__title">Lighter Structures Need Less Steel &amp; Cement</h2>
            <p>
              By lowering slab and precast panel density by up to 35%, STRUCTOLITE® reduces
              reinforcing steel tonnage, foundation concrete volume, and crane transport fuel—while
              replacing virgin quarry gravel with circular mineral aggregates.
            </p>
            <ul className="vs-red-bullets vs-mt-3">
              <li className="vs-red-bullets__item">
                Compatible with low-clinker CEM II / CEM III and geopolymer binders
              </li>
              <li className="vs-red-bullets__item">
                Solar-powered batching silos and closed-loop concrete wash-water systems
              </li>
              <li className="vs-red-bullets__item">
                Verified Environmental Product Declarations (EPDs) for LEED &amp; DGNB scoring
              </li>
            </ul>
            <div className="vs-btn-row">
              <Link to="/contact" className="vs-btn vs-btn--primary">
                Request Building EPD Data <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div>
            <img
              src={sustainabilityConstructionImg}
              alt="Sustainable precast concrete modular building under construction"
              className="vs-split__img"
            />
          </div>
        </div>
      </section>

      <section className="vs-section vs-section--grey">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Facts at a Glance</span>
          <h2 className="vs-section__title">Verified Construction Carbon Performance</h2>
          <div className="vs-stats-grid">
            {SUSTAINABILITY_KPIS.map((kpi) => (
              <div key={kpi.label} className="vs-stat-card">
                <p className="vs-stat-card__num">{kpi.num}</p>
                <p className="vs-stat-card__label">{kpi.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="vs-section">
        <div className="vs-container vs-split">
          <div>
            <img
              src={facilityPrefabEuImg}
              alt="Solar panels on Schlüsselfeld precast and construction technology campus"
              className="vs-split__img"
            />
          </div>
          <div>
            <span className="vs-badge vs-badge--dark">Net-Zero Facilities</span>
            <h2 className="vs-section__title">Solar Batching Plants &amp; Heat Recovery</h2>
            <p>
              Our Schlüsselfeld construction technology campus pairs high-output rooftop solar
              arrays with waste-heat recuperation across rotary kilns and automated aggregate silos.
            </p>
            <div className="vs-btn-row">
              <Link to="/about" className="vs-btn vs-btn--outline">
                Explore Our Company <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FeaturesSection showFaq={false} />
      <ContactSection />
    </>
  );
}
