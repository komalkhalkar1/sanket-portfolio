
import React from "react";

function Education() {

  const education = [
    {
      degree: "Post Graduate Diploma in Management",
      specialization: "Project Management",
      institute:
        "Institute of Infrastructure Studies and Construction Management",
      score: "8.47 CGPA",
      duration: "2019 - 2021"
    },
    {
      degree: "Bachelor of Engineering",
      specialization: "Civil Engineering",
      institute: "Sanjivani College of Engineering, Kopargaon",
      score: "7.00 CGPA",
      duration: "2015 - 2019"
    },
    {
      degree: "12th Science (PCM)",
      specialization: "Science",
      institute:
        "Saraswati Bhuvan E.S. College of Science, Aurangabad",
      score: "61.68%",
      duration: "2014 - 2015"
    }
  ];

  const certifications = [
    "Java Programming Certificate",
    "SAP Course Completion Certificate – MM Module",
    "SAP Course Internship Certificate – MM Module"
  ];

  return (
    <section className="education section" id="education">

      <div className="section-heading">
        <p>ACADEMIC BACKGROUND</p>
        <h2>Education & <span>Certifications</span></h2>
      </div>

      <div className="education-grid">

        <div className="education-column">
          <h3>Education</h3>

          {education.map((item, index) => (

            <div className="education-card" key={index}>

              <span className="education-duration">
                {item.duration}
              </span>

              <h4>{item.degree}</h4>

              <p className="specialization">
                {item.specialization}
              </p>

              <p className="institute">
                {item.institute}
              </p>

              <span className="education-score">
                {item.score}
              </span>

            </div>

          ))}

        </div>

        <div className="certification-column">

          <h3>Certifications</h3>

          {certifications.map((certificate, index) => (

            <div className="certification-card" key={index}>

              <span className="certificate-icon">
                ✓
              </span>

              <p>{certificate}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Education;
