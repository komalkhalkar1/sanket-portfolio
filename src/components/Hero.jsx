
import React from "react";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-container">

        <div className="hero-content">

          <p className="hero-tag">
            SAP COMMERCE CLOUD SPECIALIST
          </p>

          <h1>
            Hi, I'm <span>Sanket Game</span>
          </h1>

          <h2>
            SAP Commerce Cloud (Hybris)
            <br />
            Backend Consultant
          </h2>

          <p className="hero-description">
            Backend Developer with 4+ years of experience
            in Java and B2B/B2C e-commerce solutions.
            Specialized in SAP Commerce Cloud, Spring Boot,
            REST APIs and enterprise integrations.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              Explore My Work
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>

            <a
              href="/SanketGameCv-22Dec26-HybrisDeveloper.pdf"
              download="SanketGameCv-22Dec26-HybrisDeveloper.pdf"
              className="secondary-btn"
            >
              Download Resume
            </a>

          </div>

          <div className="hero-stats">

            <div>
              <h3>4+</h3>
              <p>Years Experience</p>
            </div>

            <div>
              <h3>Java</h3>
              <p>Backend Development</p>
            </div>

            <div>
              <h3>SAP</h3>
              <p>Commerce Cloud</p>
            </div>

          </div>

        </div>

        <div className="hero-image">
          <img src="/sanket.jpeg" alt="Sanket Game - SAP Commerce Cloud Backend Consultant" />
        </div>

      </div>

    </section>
  );
}

export default Hero;
