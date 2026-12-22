
import React from "react";

function Projects() {

  const projects = [
    {
      number: "01",
      category: "GENERATIVE AI + SAP COMMERCE",
      title: "AI Product Description Generator",
      description:
        "Developed a Generative AI extension for SAP Commerce 2211 using Java 21 and a local LLM (Ollama, Qwen 2.5) to automatically generate product descriptions.",
      technologies: [
        "Java 21",
        "SAP Commerce 2211",
        "Ollama",
        "Qwen 2.5",
        "CronJobs",
        "FlexibleSearch"
      ],
      github:
        "https://github.com/sanketGame01/ai-description-generator"
    },
    {
      number: "02",
      category: "GENERATIVE AI + IMAGE PROCESSING",
      title: "AI Description Generator by Product Image",
      description:
        "Extended the AI product description generator to create product descriptions using product images and specifications with fact-grounded prompt engineering.",
      technologies: [
        "Java",
        "Generative AI",
        "LLM",
        "Prompt Engineering",
        "SAP Commerce"
      ],
      github:
        "https://github.com/sanketGame01/ai-description-generator-by-image"
    },
    // {
    //   number: "03",
    //   category: "B2B E-COMMERCE",
    //   title: "Product Inclusion / Exclusion Engine",
    //   description:
    //     "Developed a product visibility engine controlling access to 10K+ products based on customer hierarchy, sales area and material group.",
    //   technologies: [
    //     "SAP Commerce",
    //     "Java",
    //     "FlexibleSearch",
    //     "ImpEx",
    //     "B2B"
    //   ],
    //   github: null
    // },
    // {
    //   number: "04",
    //   category: "ENTERPRISE E-COMMERCE",
    //   title: "TradeNet Migration",
    //   description:
    //     "Worked on migrating a legacy marine-trade application to Java 8, Spring Boot and Spring Data JPA, improving API and microservice performance.",
    //   technologies: [
    //     "Java 8",
    //     "Spring Boot",
    //     "Spring Data JPA",
    //     "REST APIs",
    //     "Microservices"
    //   ],
    //   github: null
    // }
  ];

  return (
    <section className="projects section" id="projects">

      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
      </div>

      <div className="projects-grid">

        {projects.map((project) => (

          <div className="project-card" key={project.number}>

            <div className="project-top">
              <span className="project-number">
                {project.number}
              </span>

              <span className="project-category">
                {project.category}
              </span>
            </div>

            <h3>{project.title}</h3>

            <p className="project-description">
              {project.description}
            </p>

            <div className="project-tech">
              {project.technologies.map((tech, index) => (
                <span key={index}>{tech}</span>
              ))}
            </div>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="github-link"
              >
                View on GitHub ↗
              </a>
            )}

          </div>

        ))}

      </div>

    </section>
  );
}

export default Projects;
