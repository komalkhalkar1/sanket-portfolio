
import React from "react";

function About() {
  return (
    <section className="about section" id="about">

      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-content">

        <div className="about-text">

          <h3>
            SAP Commerce Cloud Backend Consultant
          </h3>

          <p>
            I am a Backend Consultant with 4+ years of
            experience in Java development and SAP Commerce
            Cloud (Hybris), specializing in B2B and B2C
            e-commerce applications.
          </p>

          <p>
            My expertise includes developing OCC REST APIs,
            integrating SAP ECC using BAPI, customizing Solr
            search, and implementing order management
            workflows using CronJobs, ImpEx and FlexibleSearch.
          </p>

          <p>
            I have also worked with Spring Boot,
            Microservices, Docker, AWS and CI/CD pipelines.
            I am passionate about building scalable backend
            solutions and exploring Generative AI
            integrations in enterprise applications.
          </p>

        </div>

        <div className="about-details">

          <div className="detail-card">
            <h4>4+ Years</h4>
            <p>Professional Experience</p>
          </div>

          <div className="detail-card">
            <h4>Java</h4>
            <p>Backend Development</p>
          </div>

          <div className="detail-card">
            <h4>SAP Hybris</h4>
            <p>Commerce Cloud</p>
          </div>

          <div className="detail-card">
            <h4>Generative AI</h4>
            <p>LLM Integration</p>
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
