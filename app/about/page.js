export default function About() {
  return (
    <section className="whatSection aboutSection">
      <h1>About Me</h1>

      <div className="commonCard">
        <h2>🎯 Career Objective</h2>
        <p>
          Aspiring Software Engineer with a strong interest in Artificial Intelligence,
          Machine Learning, and Software Development, seeking opportunities to build scalable
          solutions and contribute to impactful real-world projects.
        </p>
      </div>

      <div className="commonCard">
        <h2>👨‍💻 Who I Am</h2>
        <p>
          I'm Vikash Kumar Dhawan, a 3rd-year B.Tech Computer Science student at PSIT Kanpur.
          I have strong foundations in Data Structures, Algorithms, and Full-Stack Development.
          I am passionate about building real-world projects and continuously learning new technologies.
        </p>
      </div>

      <div className="commonCard">
        <h2>🎓 Education</h2>
        <p><strong>B.Tech CSE</strong> – PSIT Kanpur (2021–2027)</p>
        <p>CGPA: 7.4/10</p>
        <br />
        <p><strong>Class XII</strong> – Police Modern School</p>
        <p>Percentage: 72.5%</p>
      </div>

      <div className="commonCard">
        <h2>🚀 Technical Skills</h2>

        <div className="skillsPills">
          <span>Python</span>
          <span>Java</span>
          <span>C++</span>
          <span>React</span>
          <span>Node.js</span>
          <span>MongoDB</span>
          <span>MySQL</span>
          <span>Git</span>
        </div>
      </div>

      <div className="commonCard">
        <h2>💼 Experience</h2>
        <p><strong>Student Partner – Internshala (Aug 2024)</strong></p>

        <ul className="expList">
          <li>Promoted internships and training programs across campus</li>
          <li>Guided students in choosing relevant opportunities</li>
          <li>Developed communication and leadership skills</li>
          <li>Managed social media campaigns and engagement</li>
        </ul>
      </div>

      <div className="commonCard">
        <h2>📜 Certifications</h2>
        <ul className="expList">
          <li>Oracle OCI Data Science Professional</li>
          <li>Machine Learning – IBM</li>
          <li>AWS Certification</li>
          <li>Databases & SQL – IBM</li>
          <li>Generative AI – Coursera</li>
        </ul>
      </div>
    </section>
  );
}