export default function GenTwin() {
  return (
    <div className="projectPage">

      {/* Title */}
      <h1 className="projectTitle">GenTwin</h1>

      {/* Tagline */}
      <p className="projectTagline">
        AI-based Cybersecurity Vulnerability Detection using Generative AI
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
          href="https://drive.google.com/file/d/1pP9pti19XwDh8yXwzHCCa_HUci9ZZTpZ/view?usp=sharing"   // ⚠️ MUST match your public file name
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          🖼️ View Demo
        </a>
      </div>

      {/* Tech Stack */}
      <section className="card">
        <h2>🚀 Tech Stack</h2>
        <div className="techStack">
          <span>Python</span>
          <span>PyTorch</span>
          <span>SimPy</span>
          <span>Streamlit</span>
        </div>
      </section>

      {/* Features */}
      <section className="card">
        <h2>✨ Features</h2>
        <ul>
          <li>Cybersecurity framework using Generative AI</li>
          <li>Variational Autoencoder (VAE) for attack simulation</li>
          <li>Digital Twin-based system modeling</li>
          <li>Detection of unknown cyber threats</li>
        </ul>
      </section>

      {/* Goal */}
      <section className="card">
        <h2>🎯 Goal</h2>
        <p>
          To proactively identify vulnerabilities in industrial systems using AI-generated attack scenarios.
        </p>
      </section>

      {/* Challenges */}
      <section className="card">
        <h2>⚡ Challenges</h2>
        <ul>
          <li>Designing VAE for realistic attack simulation</li>
          <li>Integrating Digital Twin concept with cybersecurity</li>
          <li>Handling complex system modeling</li>
        </ul>
      </section>

      {/* Impact */}
      <section className="card">
        <h2>📈 Impact</h2>
        <p>
          Enables proactive detection of unknown cyber threats, improving system security.
        </p>
      </section>

    </div>
  );
}