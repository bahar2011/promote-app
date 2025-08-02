import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="contact">
      {/* Header Section */}
      <section className="contact-header">
        <div className="contact-header-content">
          <h1>Kontakt</h1>
          <p>
            Haben Sie Fragen zu unseren Services? Wir sind hier, um Ihnen zu helfen!
            Kontaktieren Sie uns gerne über das Formular oder unsere direkten Kontaktdaten.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Information */}
            <div className="contact-info">
              <h2>Kontaktinformationen</h2>
              
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div>
                  <h4>E-Mail</h4>
                  <p>info@promote-services.de</p>
                  <p>support@promote-services.de</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📞</div>
                <div>
                  <h4>Telefon</h4>
                  <p>+49 (0) 123 456 789</p>
                  <p>Mo-Fr: 9:00 - 18:00 Uhr</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div>
                  <h4>Adresse</h4>
                  <p>Musterstraße 123</p>
                  <p>12345 Musterstadt</p>
                  <p>Deutschland</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">⏰</div>
                <div>
                  <h4>Öffnungszeiten</h4>
                  <p>Montag - Freitag: 9:00 - 18:00</p>
                  <p>Samstag: 10:00 - 14:00</p>
                  <p>Sonntag: Geschlossen</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>Nachricht senden</h2>
              
              {submitStatus === 'success' && (
                <div className="alert alert-success">
                  ✅ Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet. Wir melden uns bald bei Ihnen.
                </div>
              )}
              
              {submitStatus === 'error' && (
                <div className="alert alert-error">
                  ❌ Es gab einen Fehler beim Senden Ihrer Nachricht. Bitte versuchen Sie es erneut.
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Ihr vollständiger Name"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">E-Mail *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="ihre.email@beispiel.de"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Betreff</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                  >
                    <option value="">Bitte wählen Sie einen Betreff</option>
                    <option value="promote">Frage zu Promote Service</option>
                    <option value="bewerben">Frage zu Bewerbung Service</option>
                    <option value="general">Allgemeine Anfrage</option>
                    <option value="support">Technischer Support</option>
                    <option value="partnership">Partnerschaft</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Nachricht *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Beschreiben Sie Ihr Anliegen..."
                  />
                </div>

                <button 
                  type="submit" 
                  className="submit-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Wird gesendet...' : 'Nachricht senden'}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
