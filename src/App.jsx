import { useEffect, useState } from 'react';
import heroSolar from './assets/hero-solar.svg';
import installTeam from './assets/install-team.svg';
import monitoring from './assets/monitoring.svg';
import logo from './assets/North Coast Power 1.png';

const useRevealOnScroll = () => {
  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || '0';
            entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
      }
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);
};

const App = () => {
  useRevealOnScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <div>
      <header className="site-header">
        <div className="brand">
          <img
            src={logo}
            alt="North Coast Power logo"
            width="64"
            height="64"
            loading="eager"
            decoding="async"
            className="brand-logo"
          />
          <div>
            <p className="brand-name">North Coast Power</p>
            <p className="brand-tag">Electrician & Solar Company · South Africa</p>
          </div>
        </div>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-controls="primary-nav"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav id="primary-nav" className={`site-nav${menuOpen ? ' is-open' : ''}`}>
          <a href="#services" onClick={handleNavClick}>
            Services
          </a>
          <a href="#solar" onClick={handleNavClick}>
            Solar
          </a>
          <a href="#trust" onClick={handleNavClick}>
            Why Us
          </a>
          <a href="#contact" className="nav-cta" onClick={handleNavClick}>
            Get a Quote
          </a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content reveal">
            <p className="eyebrow">Power confidence for every build</p>
            <h1>
              Electrical and solar work
              <span className="accent">engineered for reliability</span>.
            </h1>
            <p className="lead">
              North Coast Power helps KZN homes and businesses stay powered with compliant electrical
              work, solar installations, and energy monitoring that keeps costs under control. We
              also travel nationwide when the project calls for it.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">
                Request a site visit
              </a>
              <a className="button ghost" href="#services">
                Explore services
              </a>
            </div>
            <div className="hero-stats">
              <div>
                <p className="stat">Solar-ready installs</p>
                <p className="stat-sub">Design, supply, and commission.</p>
              </div>
              <div>
                <p className="stat">Certified compliance</p>
                <p className="stat-sub">SANS-aligned electrical work.</p>
              </div>
              <div>
                <p className="stat">Responsive service</p>
                <p className="stat-sub">Emergency call-outs available.</p>
              </div>
            </div>
          </div>
          <div className="hero-card reveal" data-delay="120">
            <img
              src={heroSolar}
              alt="Solar panels under a coastal sky"
              loading="eager"
              decoding="async"
              width="1200"
              height="800"
              className="hero-image"
            />
            <div className="card-top">
              <p>Live system snapshot</p>
              <span>Durban · North Coast</span>
            </div>
            <div className="card-metrics">
              <div>
                <p className="metric">8.2kW</p>
                <p className="metric-label">Solar output</p>
              </div>
              <div>
                <p className="metric">71%</p>
                <p className="metric-label">Self-consumption</p>
              </div>
              <div>
                <p className="metric">14h</p>
                <p className="metric-label">Backup coverage</p>
              </div>
            </div>
            <div className="card-bottom">
              <p>24/7 monitoring, smart switching, and maintenance plans.</p>
              <a href="#contact">Talk to a specialist →</a>
            </div>
          </div>
        </section>

        <section className="marquee">
          <div className="marquee-track">
            <span>Residential</span>
            <span>Commercial</span>
            <span>Solar PV</span>
            <span>Inverters</span>
            <span>Battery storage</span>
            <span>Compliance Certificates</span>
            <span>Lighting upgrades</span>
            <span>Maintenance</span>
            <span aria-hidden="true">Residential</span>
            <span aria-hidden="true">Commercial</span>
            <span aria-hidden="true">Solar PV</span>
            <span aria-hidden="true">Inverters</span>
            <span aria-hidden="true">Battery storage</span>
            <span aria-hidden="true">Compliance Certificates</span>
            <span aria-hidden="true">Lighting upgrades</span>
            <span aria-hidden="true">Maintenance</span>
          </div>
        </section>

        <section id="services" className="services">
          <div className="section-header reveal">
            <p className="eyebrow">Full-service electrical partner</p>
            <h2>Everything you need to stay powered.</h2>
            <p>
              We blend certified electrical work with modern solar solutions, so every project is
              safe, scalable, and ready for load-shedding realities.
            </p>
          </div>
          <div className="service-grid">
            <article className="reveal">
              <h3>Electrical installations</h3>
              <p>
                New builds, renovations, DB board upgrades, and lighting layouts designed to meet
                South African compliance standards.
              </p>
            </article>
            <article className="reveal" data-delay="80">
              <h3>Fault finding & repairs</h3>
              <p>
                Rapid diagnostics, surge protection, and repairs to keep your site running safely and
                efficiently.
              </p>
            </article>
            <article className="reveal" data-delay="140">
              <h3>Solar PV & batteries</h3>
              <p>
                Tailored solar arrays, inverters, and storage sized for your demand and future growth.
              </p>
            </article>
            <article className="reveal" data-delay="200">
              <h3>Maintenance & monitoring</h3>
              <p>
                Ongoing checks, remote monitoring, and performance reports to protect your energy
                investment.
              </p>
            </article>
          </div>
        </section>

        <section id="solar" className="solar">
          <div className="solar-info reveal">
            <p className="eyebrow">Solar built for coastal conditions</p>
            <h2>Capture sunlight. Store confidence.</h2>
            <p>
              From site assessment to commissioning, we build solar solutions that match your lifestyle
              or business profile. Every system is mapped for performance, redundancy, and safety.
            </p>
            <ul className="solar-list">
              <li>System sizing and energy audits</li>
              <li>Hybrid inverter integration</li>
              <li>Battery storage for essential circuits</li>
              <li>Grid-tied and off-grid configurations</li>
            </ul>
          </div>
          <div className="solar-panel">
            <div className="panel-card reveal" data-delay="120">
              <h3>North Coast Power Plan</h3>
              <p>Custom energy blueprint in 5 steps.</p>
              <ol>
                <li>On-site assessment</li>
                <li>Load profile modelling</li>
                <li>System design + quote</li>
                <li>Install + compliance</li>
                <li>Monitoring + support</li>
              </ol>
              <a className="button small" href="#contact">
                Schedule a consult
              </a>
            </div>
          </div>
        </section>

        <section id="trust" className="trust">
          <div className="section-header reveal">
            <p className="eyebrow">Why clients choose us</p>
            <h2>Local expertise, national-grade standards.</h2>
          </div>
          <div className="trust-grid">
            <div className="reveal">
              <h3>Safety first</h3>
              <p>
                Every installation is documented, tested, and handed over with clear operational
                guidance.
              </p>
            </div>
            <div className="reveal" data-delay="80">
              <h3>Transparent reporting</h3>
              <p>
                We provide line-item quotes and system reports so you know exactly what you are paying
                for.
              </p>
            </div>
            <div className="reveal" data-delay="140">
              <h3>Future-ready design</h3>
              <p>
                Systems are designed to scale with additional panels, batteries, or site extensions.
              </p>
            </div>
          </div>
        </section>

        <section className="projects">
          <div className="section-header reveal">
            <p className="eyebrow">Recent work</p>
            <h2>Solar + electrical delivered across KZN.</h2>
            <p>
              From residential upgrades to commercial installs, our team delivers clean cabling,
              documented compliance, and systems that perform in real conditions.
            </p>
          </div>
          <div className="project-grid">
            <article className="project-card reveal">
              <img
                src={installTeam}
                alt="Installation team preparing a solar setup"
                loading="lazy"
                decoding="async"
                width="1200"
                height="800"
              />
              <div>
                <h3>Residential solar install</h3>
                <p>Hybrid inverter, battery backup, and compliance certificates.</p>
              </div>
            </article>
            <article className="project-card reveal" data-delay="80">
              <img
                src={monitoring}
                alt="Energy monitoring dashboard for a commercial site"
                loading="lazy"
                decoding="async"
                width="1200"
                height="800"
              />
              <div>
                <h3>Commercial monitoring</h3>
                <p>Remote performance tracking and maintenance reporting.</p>
              </div>
            </article>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="contact-card reveal">
            <h2>Let’s power your next project.</h2>
            <p>
              Tell us what you need and we will prepare a tailored recommendation within one business
              day.
            </p>
            <form className="contact-form">
              <div className="form-row">
                <input type="text" name="name" placeholder="Full name" required />
                <input type="email" name="email" placeholder="Email address" required />
              </div>
              <div className="form-row">
                <input type="tel" name="phone" placeholder="Phone number" />
                <input type="text" name="location" placeholder="City / Town" />
              </div>
              <textarea name="project" rows="4" placeholder="Tell us about the project"></textarea>
              <button className="button primary" type="submit">
                Send enquiry
              </button>
            </form>
          </div>
          <div className="contact-info">
            <div className="reveal">
              <p className="info-title">Service area</p>
              <p>Primary coverage: KZN. Nationwide projects available on request.</p>
            </div>
            <div className="reveal" data-delay="80">
              <p className="info-title">Availability</p>
              <p>Monday to Saturday · 7am – 6pm</p>
            </div>
            <div className="reveal" data-delay="140">
              <p className="info-title">Emergency response</p>
              <p>After-hours call-outs by arrangement.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 North Coast Power. All rights reserved.</p>
        <p>Electrician & solar specialists based in South Africa.</p>
      </footer>
    </div>
  );
};

export default App;




