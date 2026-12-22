
import React from "react";

function Experience() {

  const experiences = [
    {
      role: "SAP Commerce Backend Consultant",
      company: "Knack Systems",
      client: "Apex Tool Group & Electrolux",
      duration: "Jan 2025 - Present",
     points: [
      "Developed a Product Inclusion and Exclusion Engine to manage the visibility of 10K+ products based on customer hierarchy, sales area, and material group.",

      "Integrated SAP ECC using BAPI for real-time pricing and inventory data with response times under 500ms.",

      "Developed 8 custom OCC REST API controllers for B2B user, order, and account management.",

      "Customized Solr search queries, filters, and value providers to improve product search accuracy and reduce zero-result searches by 30%.",

      "Worked on SAP S/4HANA integration using SAP CPI.",

      "Implemented CronJobs, FlexibleSearch queries, and Groovy scripts for backend operations and data management.",

      "Resolved CCv2 headless commerce issues, including NullPointerException, model-save, and CORS-related issues.",

      "Implemented 6 order lifecycle email notifications, including order confirmation, ready for pickup, reminders, completion, cancellation, and return notifications.",

      "Developed 7+ custom CronJobs, Interceptors, Populators, and Facades by extending out-of-the-box cart and catalog functionalities.",

      "Automated 5 manual data-processing tasks to improve operational efficiency.",

      "Worked on product and data modeling, WCMS configuration, and Staged-to-Online catalog synchronization.",

      "Developed 3 Assisted Service Module (ASM) pages: Login, Review Order, and My Account."
    ]
    },


    {
      role: "Java Developer",
      company: "ELink Software Technology Pvt. Ltd.",
      client: "ShipServ - London, UK & SmartChoice",
      duration: "Jul 2022 - Jan 2025",
      points: [
        "Enhanced marine trade e-commerce applications using Java, J2EE, JSP and Servlets.",
        "Migrated legacy TradeNet application to Java 8 and Spring Boot.",
        "Improved REST API response time by 30%.",
        "Optimized microservice performance by 20%.",
        "Implemented CI/CD pipelines and Docker-based deployments.",
        "Developed SAP Commerce CMS components and Backoffice customizations.",
        "Worked on backend services, facades, DAOs and interceptors."
      ]
    },
    {
      role: "Trainee Developer - Internship",
      company: "ELink Software Technology",
      client: "Internal Management Information System",
      duration: "Jan 2022 - Jul 2022",
      points: [
        "Developed an internal Management Information System.",
        "Used Java, HTML, CSS and Bootstrap.",
        "Improved page loading performance using JavaScript and jQuery."
      ]
    }
  ];

  return (
    <section className="experience section" id="experience">

      <div className="section-heading">
        <p>MY PROFESSIONAL JOURNEY</p>
        <h2>Work <span>Experience</span></h2>
      </div>

      <div className="experience-list">

        {experiences.map((exp, index) => (

          <div className="experience-card" key={index}>

            <div className="experience-header">

              <div>
                <h3>{exp.role}</h3>
                <h4>{exp.company}</h4>
                <p className="client-name">{exp.client}</p>
              </div>

              <span className="duration">
                {exp.duration}
              </span>

            </div>

            <ul>
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Experience;
