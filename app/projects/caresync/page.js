export default function CareSync() {
  return (
    <div className="projectPage">

      {/* Title */}
      <h1 className="projectTitle">CareSync</h1>

      {/* Tagline */}
      <p className="projectTagline">
        Hospital Management System with Face Recognition for Smart Patient Handling
      </p>

      {/* Buttons */}
      <div className="projectButtons">
        <a
          href="https://github.com/vikashdhawan"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          💻 GitHub
        </a>

        <a
          href="https://drive.google.com/file/d/1CHIn4Vnk2TtaBFdEYmNDh1i_N_FNfeN9/view?usp=sharing"   // 👈 put image in public folder
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          🏥 View Demo
        </a>
      </div>

      {/* Tech Stack */}
      <section className="card">
        <h2>🚀 Tech Stack</h2>
        <div className="techStack">
          <span>Python</span>
          <span>Flask</span>
          <span>OpenCV</span>
          <span>SQLite / MySQL</span>
        </div>
      </section>

      {/* Features */}
      <section className="card">
        <h2>✨ Features</h2>
        <ul>
          <li>Automated patient registration and record management</li>
          <li>Face recognition system for accurate patient identification</li>
          <li>Backend services built using Flask</li>
          <li>Database integration with SQLite/MySQL</li>
        </ul>
      </section>

      {/* Goal */}
      <section className="card">
        <h2>🎯 Goal</h2>
        <p>
          To reduce manual hospital processes and build a smart system for efficient
          patient data management and identification.
        </p>
      </section>

      {/* Challenges */}
      <section className="card">
        <h2>⚡ Challenges</h2>
        <ul>
          <li>Integrating face recognition with backend services</li>
          <li>Handling real-time image processing efficiently</li>
          <li>Managing database consistency for patient records</li>
        </ul>
      </section>

      {/* Impact */}
      <section className="card">
        <h2>📈 Impact</h2>
        <p>
          Reduced manual errors and significantly improved operational efficiency
          in patient management workflows.
        </p>
      </section>

    </div>
  );
}