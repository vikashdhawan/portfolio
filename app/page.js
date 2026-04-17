"use client";

import { useState } from "react";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <main>

      {/* HERO (UPDATED ONLY THIS PART) */}
      <section id="home" className="firstSection">
        <div className="leftSection">

          <h1 className="heroTitle">Hi, I'm</h1>

          <h1 className="name typing">Vikash Kumar Dhawan</h1>

          <h2 className="role">
            Aspiring Software Engineer | AI & Frontend Developer
          </h2>

          <p>
            Passionate about building scalable solutions using AI, Machine Learning,
            and modern web technologies.
          </p>

          <div className="buttons">
            <a href="/resume-vikash.pdf" download className="btn">
              Download Resume
            </a>

            <a href="https://github.com/vikashdhawan" target="_blank" className="btn">
              GitHub
            </a>
          </div>

        </div>

        <div className="rightSection">
          <img src="/kindpng_1127970.png" alt="Developer" />
        </div>
      </section>

      <hr />

      {/* EDUCATION */}
      <section className="whatSection">
        <h1>Education</h1>

        <div className="commonCard">
          B.Tech CSE – Pranveer Singh Institute of Technology (2023–2027)
          <br />Percentage: 74.8%
        </div>

        <div className="commonCard">
          Class XII – Police Modern School (2022)
          <br />Percentage: 72.5%
          </div>
         </section>

          <section className="whatSection">
       <h1>Experience</h1>

       <div className="commonCard">

       <div className="expHeader">
       <h2>Student Partner (ISP) – Internshala</h2>
       <span>Aug 2024</span>
       </div>

       <p className="expRole">Campus Ambassador Role</p>

      <ul className="expList">
        <li>Promoted internships and online training programs across campus</li>
        <li>Guided students in identifying relevant internships and courses</li>
       <li>Developed communication, leadership, and outreach skills</li>
       <li>Managed social media branding and digital campaigns</li>
      </ul>

     </div>
    </section>

      <div className="commonCard">
        <h2>Technical Skills</h2>

        <ul className="skillsListNew">
         <li><strong>Programming Languages:</strong> Python, Java, C++, C</li>
         <li><strong>Core Concepts:</strong> OOP, DBMS, Operating Systems, Computer Networks</li>
         <li><strong>Web Development:</strong> HTML, CSS, JavaScript, React.js, Node.js</li>
         <li><strong>Databases:</strong> MySQL (SQL), Firebase, MongoDB (NoSQL)</li>
         <li><strong>Tools:</strong> Git, GitHub, VS Code, Jupyter Notebook</li>
        </ul>
      </div>

      {/* PROJECTS */}
      <section id="projects" className="projectsSection">
        <h1>Projects</h1>

        <div className="projectCard" onClick={() => setSelectedProject("gentwin")}>
          <h2>GenTwin – AI Cybersecurity System</h2>
          <p>Click to view details</p>
        </div>

        <div className="projectCard" onClick={() => setSelectedProject("movie")}>
          <h2>Movie Recommendation System</h2>
          <p>Click to view details</p>
        </div>

        <div className="projectCard" onClick={() => setSelectedProject("health")}>
          <h2>CareSync – Hospital Management</h2>
          <p>Click to view details</p>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="whatSection">
        <h1>Certifications</h1>

        <div className="commonCard">Oracle OCI Data Science Professional</div>
        <div className="commonCard">Machine Learning – IBM</div>
        <div className="commonCard">AWS Certification</div>
        <div className="commonCard">Databases & SQL – IBM</div>
        <div className="commonCard">Generative AI – Coursera</div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contactSection">
        <h1>Contact</h1>

        <p className="locationText">Location: India</p>

        <div className="form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>

          <button>Send Message</button>
        </div>
      </section>

    </main>
  );
}