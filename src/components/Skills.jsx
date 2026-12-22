
import React from "react";

function Skills() {

  const skillCategories = [
    {
      title: "SAP Commerce Cloud",
      skills: [
        "SAP Commerce 2211",
        "OCC REST APIs",
        "ImpEx",
        "FlexibleSearch",
        "Solr",
        "Backoffice",
        "CronJobs",
        "WCMS",
        "SmartEdit",
        "ASM",
        "Catalog Sync"
      ]
    },
    {
      title: "Java & Backend Development",
      skills: [
        "Java 8 / 17 / 21",
        "J2EE",
        "Spring Boot",
        "Spring MVC",
        "Spring Data JPA",
        "Hibernate",
        "JDBC",
        "Microservices",
        "REST APIs",
        "GraphQL"
      ]
    },
    {
      title: "Database & Frontend",
      skills: [
        "MySQL",
        "Oracle",
        "PostgreSQL",
        "SQL",
        "JavaScript",
        "TypeScript",
        "React",
        "Angular",
        "HTML5",
        "CSS3"
      ]
    },
    {
      title: "DevOps, Cloud & AI",
      skills: [
        "Docker",
        "AWS ECR",
        "Jenkins",
        "CI/CD",
        "WebLogic",
        "Git",
        "Bitbucket",
        "LLM Integration",
        "Ollama",
        "Prompt Engineering"
      ]
    }
  ];

  return (
    <section className="skills section" id="skills">

      <div className="section-heading">
        <p>MY EXPERTISE</p>
        <h2>Technical <span>Skills</span></h2>
      </div>

      <div className="skills-grid">

        {skillCategories.map((category, index) => (

          <div className="skill-card" key={index}>

            <h3>{category.title}</h3>

            <div className="skill-list">

              {category.skills.map((skill, i) => (
                <span className="skill-item" key={i}>
                  {skill}
                </span>
              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Skills;
