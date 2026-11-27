import { useState } from 'react';
import { MapPin } from 'lucide-react';
import { LOCATIONS_DATA } from '../data/siteData';

export default function LocationsSection() {
  const [activeId, setActiveId] = useState(LOCATIONS_DATA[0].id);
  const current = LOCATIONS_DATA.find((loc) => loc.id === activeId) || LOCATIONS_DATA[0];

  return (
    <section className="vs-locations" id="locations" aria-label="Global Production Locations">
      <div className="vs-container">
        <span className="vs-badge vs-badge--red">Locations</span>
        <h2 className="vs-section__title">Our Locations Worldwide</h2>

        <div className="vs-locations__layout">
          <div className="vs-locations__list" role="tablist" aria-label="Select facility">
            {LOCATIONS_DATA.map((loc) => (
              <button
                key={loc.id}
                type="button"
                role="tab"
                aria-selected={loc.id === activeId}
                className={`vs-locations__item ${
                  loc.id === activeId ? 'vs-locations__item--active' : ''
                }`}
                onClick={() => setActiveId(loc.id)}
              >
                <img
                  src={loc.image}
                  alt={loc.city}
                  className="vs-locations__thumb"
                  loading="lazy"
                />
                <div>
                  <p className="vs-locations__name">{loc.title}</p>
                  <p className="vs-locations__city">{loc.city}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="vs-locations__stage">
            <div className="vs-locations__map-wrap">
              <svg
                viewBox="0 0 800 380"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Global plant locations map"
              >
                <rect width="800" height="380" rx="12" fill="#181F26" />
                {/* Simplified stylized continental silhouettes */}
                <path
                  d="M85 85 L220 75 L255 130 L215 190 L165 205 L125 160 Z"
                  fill="#383E45"
                />
                <path
                  d="M195 215 L260 225 L275 305 L225 345 L195 290 Z"
                  fill="#383E45"
                />
                <path
                  d="M365 75 L475 70 L495 135 L430 155 L360 130 Z"
                  fill="#383E45"
                />
                <path
                  d="M370 165 L465 165 L490 250 L435 320 L380 270 Z"
                  fill="#383E45"
                />
                <path
                  d="M495 75 L695 85 L725 170 L620 215 L515 170 Z"
                  fill="#383E45"
                />
                <path
                  d="M615 245 L710 250 L725 315 L630 320 Z"
                  fill="#383E45"
                />

                {LOCATIONS_DATA.map((loc) => {
                  const cx = loc.coords.x * 8;
                  const cy = loc.coords.y * 3.8;
                  const isActive = loc.id === activeId;
                  return (
                    <g
                      key={loc.id}
                      className="vs-locations__pin"
                      onClick={() => setActiveId(loc.id)}
                    >
                      {isActive && (
                        <circle cx={cx} cy={cy} r="22" fill="#EB0000" fillOpacity="0.28" />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={isActive ? 9 : 6}
                        fill={isActive ? '#EB0000' : '#FFFFFF'}
                        stroke="#222931"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="vs-locations__detail">
              <img
                src={current.image}
                alt={current.title}
                className="vs-locations__detail-img"
              />
              <div>
                <span className="vs-badge vs-badge--red">{current.type}</span>
                <h3>{current.title}</h3>
                <p>
                  <MapPin size={14} /> {current.address}
                </p>
                <p>{current.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

