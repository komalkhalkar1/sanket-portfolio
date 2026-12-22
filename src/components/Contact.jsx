import React from "react";

function Contact() {
  return (
    <section className="contact section" id="contact">

      <div className="section-heading">
        <p>GET IN TOUCH</p>
        <h2>Let's <span>Connect</span></h2>
      </div>

      <p className="contact-description">
        I'm open to exciting opportunities in SAP Commerce Cloud,
        Java Backend Development and E-commerce projects.
        Feel free to connect with me.
      </p>

      <div className="contact-grid">

        <div className="contact-card">
          <h3>Phone</h3>
          <a href="tel:+919172039939">+91 9172039939</a>
        </div>

        <div className="contact-card">
          <h3>Email</h3>
          <a href="mailto:sanketgame111@gmail.com">
            sanketgame111@gmail.com
          </a>
        </div>

        <div className="contact-card">
          <h3>Location</h3>
          <p>Pune, Maharashtra, India</p>
        </div>

        <div className="contact-card">
          <h3>LinkedIn</h3>
          <a
            href="https://linkedin.com/in/sanketgame"
            target="_blank"
            rel="noreferrer"
          >
            View LinkedIn Profile
          </a>
        </div>

        <div className="contact-card">
          <h3>GitHub</h3>
          <a
            href="https://github.com/sanketGame01"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub Profile
          </a>
        </div>

      </div>

    </section>
  );
}

export default Contact;