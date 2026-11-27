import { Link } from 'react-router-dom';
import { ArrowRight, Building, Leaf, Microscope } from 'lucide-react';
import { ABOUT_PILLARS } from '../data/siteData';

const PILLAR_ICONS = {
  Building,
  Leaf,
  Microscope,
};

export default function AboutSection() {
  return (
    <section className="vs-about" id="about" aria-label="About STRUCTONOVA Construction Group">
      <div className="vs-container">
        <div className="vs-about__header">
          <span className="vs-badge vs-badge--red">About STRUCTONOVA Group</span>
          <h2 className="vs-about__title">Engineering Safer, Lighter &amp; Faster Construction</h2>
        </div>

        <div className="vs-about__pillars">
          {ABOUT_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconName] || Building;
            return (
              <article key={pillar.id} className="vs-about__card">
                <div>
                  <div className="vs-about__card-icon">
                    <Icon size={36} />
                  </div>
                  <h3 className="vs-about__card-title">{pillar.title}</h3>
                  <p className="vs-about__card-desc">{pillar.desc}</p>
                </div>
                <Link to={pillar.to} className="vs-arrow-link">
                  {pillar.cta} <ArrowRight size={16} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

