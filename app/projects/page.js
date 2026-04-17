export default function Projects() {
  return (
    <main>
      <section className="projectsSection">
        <h1>My Projects</h1>

        <div className="projectsContainer">

          {/* Project 1 */}
          <div className="projectCard">
            <h2>GenTwin: AI-based Cybersecurity Vulnerability Detection System 🔐</h2>
            <p><strong>Tech Stack:</strong> Python, PyTorch, SimPy, Streamlit</p>
            <ul>
              <li>Designed a cybersecurity framework using Generative AI and Digital Twin technologies</li>
              <li>Developed a Variational Autoencoder (VAE) to generate synthetic attack scenarios</li>
              <li>Simulated cyberattacks to identify vulnerabilities in industrial systems</li>
              <li><strong>Impact:</strong> Enables proactive detection of unknown cyber threats</li>
            </ul>
            <p className="date">Jan 2026 – Ongoing</p>
          </div>

          {/* Project 2 */}
          <div className="projectCard">
            <h2>Movie Recommendation System 🎬</h2>
            <p><strong>Tech Stack:</strong> Python, Pandas, Scikit-learn, Streamlit</p>
            <ul>
              <li>Built a recommendation system using content-based filtering</li>
              <li>Applied cosine similarity for personalized recommendations</li>
              <li>Performed data preprocessing and feature extraction on TMDB dataset</li>
              <li>Developed an interactive UI using Streamlit</li>
            </ul>
            <p className="date">Sep 2025 – Oct 2025</p>
          </div>

          {/* Project 3 */}
          <div className="projectCard">
            <h2>CareSync: Hospital Management System 🏥</h2>
            <p><strong>Tech Stack:</strong> Python, Flask, OpenCV, SQLite/MySQL</p>
            <ul>
              <li>Implemented patient registration and record management system</li>
              <li>Integrated face recognition using OpenCV</li>
              <li>Developed backend services using Flask</li>
              <li><strong>Impact:</strong> Reduced manual errors and improved efficiency</li>
            </ul>
            <p className="date">Oct 2025 – Dec 2025</p>
          </div>

        </div>
      </section>
    </main>
  );
}