export default function MovieProject() {
  return (
    <div className="projectPage">

      <h1 className="projectTitle">Movie Recommendation System</h1>

      <p className="projectTagline">
        Personalized Movie Suggestions using Content-Based Filtering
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
          href="https://drive.google.com/file/d/1sPLMy2SE4n-SKsnwYNBwyIt47u3ZVZUa/view?usp=sharing"   // 👈 add your image in public folder
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          🎬 View Demo
        </a>
      </div>
      {/* Tech Stack */}
      <section className="card">
        <h2>🚀 Tech Stack</h2>
        <div className="techStack">
          <span>Python</span>
          <span>Pandas</span>
          <span>Scikit-learn</span>
          <span>Streamlit</span>
        </div>
      </section>

      {/* Features */}
      <section className="card">
        <h2>✨ Features</h2>
        <ul>
          <li>Content-based movie recommendation system</li>
          <li>Cosine similarity for personalized suggestions</li>
          <li>TMDB dataset preprocessing and feature extraction</li>
          <li>Interactive UI using Streamlit</li>
        </ul>
      </section>

      {/* Goal */}
      <section className="card">
        <h2>🎯 Goal</h2>
        <p>
          To build a recommendation engine that suggests relevant movies based on user preferences.
        </p>
      </section>

      {/* Challenges */}
      <section className="card">
        <h2>⚡ Challenges</h2>
        <ul>
          <li>Handling large dataset preprocessing</li>
          <li>Optimizing similarity calculations</li>
        </ul>
      </section>

      {/* Impact */}
      <section className="card">
        <h2>📈 Impact</h2>
        <p>
          Delivered accurate and personalized movie recommendations with an intuitive UI.
        </p>
      </section>

    </div>
  );
}