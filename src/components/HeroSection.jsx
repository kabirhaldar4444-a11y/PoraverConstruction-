import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_DATA } from '../data/siteData';

export default function HeroSection() {
  return (
    <>
      <section className="vs-hero vs-section--fullwidth" aria-label="Introduction">
        <div className="vs-hero__media">
          <img
            src={HERO_DATA.heroImage}
            alt="Modern commercial building construction site with structural concrete and tower crane"
            className="vs-hero__image"
          />
          <div className="vs-hero__overlay" />
        </div>

        <div className="vs-container vs-hero__content">
          <p className="vs-hero__eyebrow">
            <span className="vs-hero__eyebrow-accent">{HERO_DATA.eyebrowBrand}</span> —{' '}
            {HERO_DATA.eyebrowSub}
          </p>
          <h1 className="vs-hero__title">{HERO_DATA.title}</h1>
          <p className="vs-hero__subtitle">{HERO_DATA.subtitle}</p>
          <div className="vs-hero__actions">
            <Link to={HERO_DATA.primaryCta.to} className="vs-btn vs-btn--primary">
              {HERO_DATA.primaryCta.label} <ArrowRight size={18} />
            </Link>
            <Link to={HERO_DATA.secondaryCta.to} className="vs-btn vs-btn--white">
              {HERO_DATA.secondaryCta.label} <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        <div className="vs-hero__bottom-cap" aria-hidden="true" />
      </section>

      <section className="vs-vision vs-section--fullwidth" aria-label="Our Vision">
        <div className="vs-container vs-vision__grid">
          <div className="vs-vision__copy">
            <span className="vs-badge vs-badge--dark">{HERO_DATA.visionBadge}</span>
            <blockquote className="vs-vision__quote">{HERO_DATA.visionQuote}</blockquote>
            <p className="vs-vision__author">{HERO_DATA.visionAuthor}</p>
            <Link to={HERO_DATA.visionCta.to} className="vs-btn vs-btn--white">
              {HERO_DATA.visionCta.label} <ArrowRight size={18} />
            </Link>
          </div>

          <div className="vs-vision__visual">
            <img
              src={HERO_DATA.visionImage}
              alt="STRUCTONOVA civil engineering and construction leadership team"
              className="vs-vision__portrait"
              loading="lazy"
            />
            <div className="vs-vision__leaders">
              {HERO_DATA.leaders.map((leader) => (
                <div key={leader.name}>
                  <p className="vs-vision__leader-name">{leader.name}</p>
                  <p className="vs-vision__leader-role">{leader.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="vs-vision__wave" aria-hidden="true" />
      </section>
    </>
  );
}

