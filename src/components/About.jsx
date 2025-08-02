import './About.css';

export default function About() {
  return (
    <div className="about">
      {/* Header Section */}
      <section className="about-header">
        <div className="about-header-content">
          <h1>Über uns</h1>
          <p>
            Wir sind Ihr vertrauensvoller Partner für Produktpromotion und 
            Bewerbungsoptimierung. Mit jahrelanger Expertise helfen wir Ihnen dabei, 
            Ihre Ziele zu erreichen und erfolgreich zu sein.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="mission-vision">
        <div className="container">
          <div className="mission-vision-grid">
            <div className="mission">
              <div className="icon">🎯</div>
              <h2>Unsere Mission</h2>
              <p>
                Wir unterstützen Unternehmen und Einzelpersonen dabei, ihr volles Potenzial 
                zu entfalten. Durch innovative Marketing-Strategien und professionelle 
                Bewerbungsberatung schaffen wir nachhaltige Erfolge.
              </p>
            </div>
            <div className="vision">
              <div className="icon">🚀</div>
              <h2>Unsere Vision</h2>
              <p>
                Eine Welt, in der jedes Produkt die Aufmerksamkeit erhält, die es verdient, 
                und jede Person die Karriere erreicht, von der sie träumt. Wir möchten der 
                führende Partner für nachhaltigen Erfolg sein.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="our-story">
        <div className="container">
          <h2>Unsere Geschichte</h2>
          <div className="story-content">
            <div className="story-text">
              <p>
                <strong>2020</strong> - Alles begann mit einer einfachen Idee: Qualitätsvolle 
                Services für Produktpromotion und Bewerbungsberatung anzubieten, die wirklich 
                Ergebnisse liefern.
              </p>
              <p>
                <strong>2021</strong> - Unser Team wuchs und wir entwickelten bewährte 
                Methoden, die unseren Kunden messbare Erfolge brachten. Über 500 zufriedene 
                Kunden vertrauten bereits auf unsere Expertise.
              </p>
              <p>
                <strong>2022</strong> - Expansion unserer Services und Einführung modernster 
                Technologien. Wir erreichten eine Erfolgsquote von über 90% bei unseren 
                Bewerbungsberatungen.
              </p>
              <p>
                <strong>2023-Heute</strong> - Als etablierter Marktführer betreuen wir 
                Unternehmen jeder Größe und haben bereits über 2000 Personen zu ihrem 
                Traumjob verholfen.
              </p>
            </div>
            <div className="story-stats">
              <div className="stat">
                <div className="stat-number">2000+</div>
                <div className="stat-label">Erfolgreiche Bewerbungen</div>
              </div>
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Beworbene Produkte</div>
              </div>
              <div className="stat">
                <div className="stat-number">90%</div>
                <div className="stat-label">Erfolgsquote</div>
              </div>
              <div className="stat">
                <div className="stat-number">4+</div>
                <div className="stat-label">Jahre Erfahrung</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="our-values">
        <div className="container">
          <h2>Unsere Werte</h2>
          <div className="values-grid">
            <div className="value-item">
              <div className="value-icon">💎</div>
              <h3>Qualität</h3>
              <p>
                Wir setzen auf höchste Standards und liefern nur erstklassige 
                Ergebnisse für unsere Kunden.
              </p>
            </div>
            <div className="value-item">
              <div className="value-icon">🤝</div>
              <h3>Vertrauen</h3>
              <p>
                Transparenz und Ehrlichkeit bilden die Grundlage aller unserer 
                Geschäftsbeziehungen.
              </p>
            </div>
            <div className="value-item">
              <div className="value-icon">⚡</div>
              <h3>Innovation</h3>
              <p>
                Wir bleiben immer am Puls der Zeit und nutzen modernste 
                Methoden und Technologien.
              </p>
            </div>
            <div className="value-item">
              <div className="value-icon">🎯</div>
              <h3>Ergebnisorientierung</h3>
              <p>
                Ihre Erfolge sind unser Maßstab. Wir arbeiten zielorientiert 
                und messbar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="our-team">
        <div className="container">
          <h2>Unser Team</h2>
          <p className="team-intro">
            Lernen Sie die Experten kennen, die hinter unserem Erfolg stehen.
          </p>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">👨‍💼</div>
              <h4>Max Mustermann</h4>
              <p className="member-role">Geschäftsführer & Marketing-Experte</p>
              <p className="member-bio">
                10+ Jahre Erfahrung in digitalem Marketing und Produktpromotion. 
                Spezialist für nachhaltige Wachstumsstrategien.
              </p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👩‍💻</div>
              <h4>Sarah Schmidt</h4>
              <p className="member-role">Leiterin Bewerbungsberatung</p>
              <p className="member-bio">
                HR-Expertin mit 8+ Jahren Erfahrung in der Personalberatung. 
                Hat über 1000 Bewerbern zum Traumjob verholfen.
              </p>
            </div>
            <div className="team-member">
              <div className="member-avatar">👨‍🎨</div>
              <h4>Tom Wagner</h4>
              <p className="member-role">Creative Director</p>
              <p className="member-bio">
                Kreativer Kopf für alle visuellen Konzepte. Sorgt dafür, 
                dass Ihre Produkte und Profile optimal präsentiert werden.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Bereit für Ihren Erfolg?</h2>
            <p>
              Lassen Sie uns gemeinsam Ihre Ziele erreichen. Kontaktieren Sie uns für 
              eine kostenlose Beratung oder starten Sie direkt mit unseren Services.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="cta-btn primary">Kontakt aufnehmen</a>
              <a href="/services" className="cta-btn secondary">Services entdecken</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 