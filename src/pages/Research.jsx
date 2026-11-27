import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import ConsultationBanner from '../components/ConsultationBanner';
import ImageGallery from '../components/ImageGallery';
import labConstructionTechImg from '../assets/images/lab-construction-tech.jpg';

const LAB_CAPABILITIES = [
  {
    title: 'EN 206 & ASTM C330 Mix Engineering',
    desc: 'Precision aggregate packing curves and water-cement ratio tuning for structural slabs, bridge decks, and precast elements.',
  },
  {
    title: 'Hydraulic Cube & Cylinder Testing',
    desc: 'Accredited compressive, flexural prism, modulus of elasticity, and freeze-thaw durability validation.',
  },
  {
    title: 'Building Physics & Acoustic Chambers',
    desc: 'Guarded hot-plate thermal U-value verification and impact-sound attenuation testing for floor assemblies.',
  },
  {
    title: 'Robotic 3D Mortar Extrusion Cell',
    desc: 'Full-scale gantry pumpability, open-time window, and green-strength buildability trials for automated wall printing.',
  },
];

export default function Research() {
  return (
    <>
      <section className="vs-page-hero">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Construction R&amp;D Lab</span>
          <h1 className="vs-page-hero__title">
            Structural Testing &amp; Automated Construction Engineering
          </h1>
          <p className="vs-page-hero__lead">
            Our central concrete and building-physics laboratory supports contractors, precast
            plants, and architects in validating lighter, faster, low-carbon structures.
          </p>
        </div>
      </section>

      <section className="vs-section">
        <div className="vs-container vs-split">
          <div>
            <span className="vs-badge vs-badge--dark">Central Structural Lab</span>
            <h2 className="vs-section__title">From Mix Bench to High-Rise Job Site</h2>
            <p>
              Whether you are engineering a pumpable LC35/38 tower slab or calibrating a robotic
              3D-printable wall mortar, our civil engineers validate slump retention, bond strength,
              and fire safety alongside your project team.
            </p>
            <ul className="vs-plus-list vs-mt-3">
              <li className="vs-plus-list__item">
                Sieve grading &amp; moisture telemetry for every silo batch
              </li>
              <li className="vs-plus-list__item">
                Shrinkage-compensated dry-mortar and screed formulation design
              </li>
              <li className="vs-plus-list__item">
                Rapid 25 kg trial sack dispatch from Germany and Ontario
              </li>
            </ul>
            <div className="vs-btn-row">
              <Link to="/contact" className="vs-btn vs-btn--primary">
                Book a Mix Trial <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          <div>
            <img
              src={labConstructionTechImg}
              alt="STRUCTONOVA hydraulic concrete compression testing laboratory"
              className="vs-split__img"
            />
          </div>
        </div>
      </section>

      <section className="vs-section vs-section--grey">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Testing Capabilities</span>
          <h2 className="vs-section__title">Laboratory Services for Contractors &amp; Engineers</h2>
          <div className="vs-apps__grid">
            {LAB_CAPABILITIES.map((cap) => (
              <article key={cap.title} className="vs-apps__card">
                <div>
                  <h3 className="vs-apps__card-title">{cap.title}</h3>
                  <p className="vs-apps__card-desc">{cap.desc}</p>
                </div>
                <Link to="/contact" className="vs-arrow-link">
                  Request test protocol <ArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ImageGallery title="Inside Our Construction Testing & Precast Facilities" />
      <ConsultationBanner />
    </>
  );
}
