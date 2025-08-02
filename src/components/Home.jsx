import { Link } from 'react-router-dom';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Willkommen bei unseren Premium Services</h1>
          <p className="hero-subtitle">
            Steigern Sie Ihren Erfolg mit unseren professionellen Lösungen für 
            Produktpromotion und Bewerbungsoptimierung
          </p>
          <div className="hero-buttons">
            <Link to="/services/promote" className="btn btn-primary">
              Produkt Promoten
            </Link>
            <Link to="/services/bewerben" className="btn btn-secondary">
              Bewerbung Optimieren
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="services-overview">
        <div className="container">
          <h2>Unsere Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon"></div>
              <h3>Promote</h3>
              <p>
                Maximieren Sie die Reichweite und den Erfolg Ihrer Produkte 
                mit unseren bewährten Marketing-Strategien und Tools.
              </p>
              <Link to="/services/promote" className="service-link">
                Jetzt starten →
              </Link>
            </div>

            <div className="service-card">
              <div className="service-icon"></div>
              <h3>Bewerben</h3>
              <p>
                Optimieren Sie Ihre Bewerbungsunterlagen und erhöhen Sie 
                Ihre Chancen auf den Traumjob mit professioneller Beratung.
              </p>
              <Link to="/services/bewerben" className="service-link">
                Jetzt starten →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Warum uns wählen?</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="feature-icon">⭐</div>
              <h4>Premium Qualität</h4>
              <p>Höchste Standards und bewährte Methoden</p>
            </div>
            <div className="feature">
              <div className="feature-icon">⚡</div>
              <h4>Schnelle Ergebnisse</h4>
              <p>Effiziente Prozesse für schnelle Resultate</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🎯</div>
              <h4>Zielgerichtet</h4>
              <p>Maßgeschneiderte Lösungen für Ihre Bedürfnisse</p>
            </div>
            <div className="feature">
              <div className="feature-icon">🔒</div>
              <h4>Sicher & Vertrauenswürdig</h4>
              <p>Ihre Daten sind bei uns in sicheren Händen</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}