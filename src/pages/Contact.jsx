import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import LocationsSection from '../components/LocationsSection';
import { BRAND_INFO, PRODUCTS_DATA } from '../data/siteData';

export default function Contact() {
  const [form, setForm] = useState({
    topic: 'Technical Formulation Consultation',
    product: PRODUCTS_DATA[0].name,
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    message: '',
    consent: false,
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim() || !form.company.trim()) {
      setError('Please complete your first name, last name, and company name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (!form.message.trim()) {
      setError('Please provide a brief description of your application or inquiry.');
      return;
    }
    if (!form.consent) {
      setError('Please accept our privacy policy to submit your inquiry.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      <section className="vs-page-hero">
        <div className="vs-container">
          <span className="vs-badge vs-badge--red">Contact</span>
          <h1 className="vs-page-hero__title">
            Contact STRUCTONOVA — Structural &amp; Site Engineering Support
          </h1>
          <p className="vs-page-hero__lead">
            Reach our technical consulting desk for EN 206 concrete mix designs, bulk silo
            logistics quotes, or 25 kg site trial sacks.
          </p>
        </div>
      </section>

      <section className="vs-section">
        <div className="vs-container vs-split">
          <div>
            <span className="vs-badge vs-badge--dark">Commercial &amp; Technical Inquiry</span>
            <h2 className="vs-section__title">Technical Consulting for Your Application</h2>

            {submitted ? (
              <div className="vs-form__success vs-form__success--light" role="status">
                <CheckCircle2 size={22} color="#EB0000" />
                <p className="vs-mt-1">
                  Thank you, {form.firstName} ({form.company}). Your inquiry regarding{' '}
                  <strong>{form.product}</strong> has been logged for our application engineering
                  team.
                </p>
                <button
                  type="button"
                  className="vs-btn vs-btn--outline vs-mt-2"
                  onClick={() => setSubmitted(false)}
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="vs-mt-3">
                <div className="vs-form__row">
                  <div className="vs-form__field">
                    <label htmlFor="c-topic" className="vs-form__label vs-form__label--dark">
                      Inquiry Topic
                    </label>
                    <select
                      id="c-topic"
                      name="topic"
                      className="vs-form__select vs-form__select--bordered"
                      value={form.topic}
                      onChange={handleChange}
                    >
                      <option>Structural Concrete Mix Consultation</option>
                      <option>Request Job-Site Trial Sacks (25 kg)</option>
                      <option>Bulk Silo &amp; Precast Plant Supply</option>
                      <option>Low-Carbon Building EPD Data</option>
                    </select>
                  </div>
                  <div className="vs-form__field">
                    <label htmlFor="c-product" className="vs-form__label vs-form__label--dark">
                      Product Line of Interest
                    </label>
                    <select
                      id="c-product"
                      name="product"
                      className="vs-form__select vs-form__select--bordered"
                      value={form.product}
                      onChange={handleChange}
                    >
                      {PRODUCTS_DATA.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name} — {p.badge}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="vs-form__row">
                  <div className="vs-form__field">
                    <label htmlFor="c-first" className="vs-form__label vs-form__label--dark">
                      First Name *
                    </label>
                    <input
                      id="c-first"
                      name="firstName"
                      type="text"
                      className="vs-form__input vs-form__input--bordered"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="vs-form__field">
                    <label htmlFor="c-last" className="vs-form__label vs-form__label--dark">
                      Last Name *
                    </label>
                    <input
                      id="c-last"
                      name="lastName"
                      type="text"
                      className="vs-form__input vs-form__input--bordered"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="vs-form__row">
                  <div className="vs-form__field">
                    <label htmlFor="c-company" className="vs-form__label vs-form__label--dark">
                      Company *
                    </label>
                    <input
                      id="c-company"
                      name="company"
                      type="text"
                      className="vs-form__input vs-form__input--bordered"
                      value={form.company}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="vs-form__field">
                    <label htmlFor="c-email" className="vs-form__label vs-form__label--dark">
                      Business Email *
                    </label>
                    <input
                      id="c-email"
                      name="email"
                      type="email"
                      className="vs-form__input vs-form__input--bordered"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="vs-form__field">
                  <label htmlFor="c-message" className="vs-form__label vs-form__label--dark">
                    Application Details / Message *
                  </label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={4}
                    className="vs-form__textarea vs-form__textarea--bordered"
                    placeholder="Describe target density, binder system, grain fraction, or volume requirements..."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <label className="vs-form__consent vs-form__consent--dark">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={handleChange}
                  />
                  <span>
                    I consent to STRUCTONOVA processing my inquiry under the{' '}
                    <Link to="/legal/privacy">Privacy Policy</Link>.
                  </span>
                </label>

                {error && <p className="vs-form__error">{error}</p>}

                <button type="submit" className="vs-btn vs-btn--primary">
                  Send Inquiry <ArrowRight size={18} />
                </button>
              </form>
            )}
          </div>

          <div className="vs-link-stack">
            <div className="vs-stat-card">
              <h3>European Headquarters</h3>
              <p className="vs-mt-1">
                <MapPin size={16} /> Industriestraße 18, 96132 Schlüsselfeld, Germany
              </p>
              <p className="vs-mt-1">
                <Phone size={16} /> {BRAND_INFO.phoneEU}
              </p>
              <p className="vs-mt-1">
                <Mail size={16} /> {BRAND_INFO.email}
              </p>
            </div>

            <div className="vs-stat-card">
              <h3>North America Plant &amp; Sales</h3>
              <p className="vs-mt-1">
                <MapPin size={16} /> 240 Commerce Park Drive, Innisfil, ON, Canada
              </p>
              <p className="vs-mt-1">
                <Phone size={16} /> {BRAND_INFO.phoneNA}
              </p>
            </div>

            <div className="vs-stat-card">
              <h3>Careers &amp; Site Engineering</h3>
              <p className="vs-mt-1">
                Interested in joining our structural concrete, precast automation, or site R&amp;D
                teams?
              </p>
              <Link to="/about" className="vs-arrow-link vs-mt-2">
                Learn about STRUCTONOVA Group <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <LocationsSection />
    </>
  );
}

