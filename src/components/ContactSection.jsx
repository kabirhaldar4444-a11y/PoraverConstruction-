import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ContactSection() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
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
      setError('Please enter your first name, last name, and company.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid business email address.');
      return;
    }
    if (!form.consent) {
      setError('Please confirm the privacy consent checkbox before subscribing.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="vs-contact-band" id="contact-newsletter" aria-label="Contact and Newsletter">
      <div className="vs-container vs-contact-band__grid">
        <div>
          <span className="vs-badge vs-badge--red">Contact Us</span>
          <h2 className="vs-contact-band__title">Contact us</h2>
          <p className="vs-contact-band__desc">
            Do you have questions regarding lightweight structural concrete mixes, thermal facade
            renders, 3D printing mortars, or bulk silo deliveries?
          </p>
          <Link to="/contact" className="vs-btn vs-btn--white">
            To the contact form <ArrowRight size={18} />
          </Link>
        </div>

        <div className="vs-newsletter-card">
          <h3 className="vs-newsletter-card__title">
            Stay informed with the STRUCTONOVA Construction Bulletin!
          </h3>

          {submitted ? (
            <div className="vs-form__success" role="status">
              <CheckCircle2 size={20} /> Thank you, {form.firstName}! Your subscription for{' '}
              {form.email} is confirmed.
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="vs-form__row">
                <div className="vs-form__field">
                  <label htmlFor="nl-first" className="vs-form__label">
                    First Name *
                  </label>
                  <input
                    id="nl-first"
                    name="firstName"
                    type="text"
                    className="vs-form__input"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="vs-form__field">
                  <label htmlFor="nl-last" className="vs-form__label">
                    Last Name *
                  </label>
                  <input
                    id="nl-last"
                    name="lastName"
                    type="text"
                    className="vs-form__input"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="vs-form__row">
                <div className="vs-form__field">
                  <label htmlFor="nl-company" className="vs-form__label">
                    Company *
                  </label>
                  <input
                    id="nl-company"
                    name="company"
                    type="text"
                    className="vs-form__input"
                    value={form.company}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="vs-form__field">
                  <label htmlFor="nl-email" className="vs-form__label">
                    Email Address *
                  </label>
                  <input
                    id="nl-email"
                    name="email"
                    type="email"
                    className="vs-form__input"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <label className="vs-form__consent">
                <input
                  type="checkbox"
                  name="consent"
                  checked={form.consent}
                  onChange={handleChange}
                />
                <span>
                  I agree to receive technical updates and product bulletins in accordance with the{' '}
                  <Link to="/legal/privacy">Privacy Policy</Link>.
                </span>
              </label>

              {error && <p className="vs-form__error">{error}</p>}

              <button type="submit" className="vs-btn vs-btn--white">
                Subscribe to Newsletter <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

