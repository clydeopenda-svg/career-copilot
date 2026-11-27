import { useState } from "react";

// The backend URL comes from VITE_API_URL (see frontend/.env.example) so a
// deployed frontend can reach a deployed backend. The local Flask address is
// only a fallback for development. A trailing slash is removed so the path
// below never ends up with "//".
const API_URL = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000"
).replace(/\/+$/, "");

function App() {
  const [profile, setProfile] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [saved, setSaved] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  function handleProfileChange(event) {
    setProfile(event.target.value);
    setSaved("");
    setAnalysis(null);
  }

  function handleJobDescriptionChange(event) {
    setJobDescription(event.target.value);
    setSaved("");
    setAnalysis(null);
  }

  function handleProfileSave() {
    if (!profile.trim()) {
      setSaved("Please enter your profile first.");
      return;
    }

    setSaved("Profile saved.");
  }

  function handleJobSave() {
    if (!jobDescription.trim()) {
      setSaved("Please enter a job description first.");
      return;
    }

    setSaved("Job description saved.");
  }

  async function analyzeJob() {
    if (!profile.trim() || !jobDescription.trim()) {
      setAnalysis({
        error: "Please enter both your profile and the job description.",
      });
      return;
    }

    setLoading(true);
    setAnalysis(null);

    try {
      const response = await fetch(`${API_URL}/api/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          profile,
          jobDescription,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setAnalysis({
          error: data.error || "Something went wrong.",
        });
        return;
      }

      setAnalysis(data);
    } catch (error) {
      setAnalysis({
        error: "Could not connect to the Career Copilot server.",
      });
    } finally {
      setLoading(false);
    }
  }

  function getScoreLabel(score) {
    if (score >= 80) {
      return "Strong match";
    }

    if (score >= 50) {
      return "Good starting point";
    }

    return "Needs improvement";
  }

  return (
    <main className="app">
      <header className="hero">
        <p className="eyebrow">CAREER COPILOT</p>

        <h1>
          Find out how well
          <span> you fit the job.</span>
        </h1>

        <p className="intro">
          Compare your skills with a job description and get practical
          feedback before you apply.
        </p>
      </header>

      <section className="workspace">
        <div className="card">
          <h2>Your profile</h2>

          <p>
            Tell us a little about your skills and experience.
          </p>

          <textarea
            value={profile}
            onChange={handleProfileChange}
            placeholder="Example: React, Python, Flask, Git, SQL..."
            rows="7"
          />

          <button onClick={handleProfileSave}>
            Save profile
          </button>
        </div>

        <div className="card">
          <h2>Job description</h2>

          <p>
            Paste the job description you want to analyze.
          </p>

          <textarea
            value={jobDescription}
            onChange={handleJobDescriptionChange}
            placeholder="Paste the job description here..."
            rows="7"
          />

          <button onClick={handleJobSave}>
            Save job
          </button>
        </div>
      </section>

      <section className="analysis">
        <button
          className="analyze-button"
          onClick={analyzeJob}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze my match"}
        </button>

        {analysis && (
          <div className="results">
            {analysis.error ? (
              <p className="error-message">
                {analysis.error}
              </p>
            ) : (
              <>
                <div className="results-header">
                  <div>
                    <p className="results-label">
                      YOUR MATCH
                    </p>

                    <h2>
                      {getScoreLabel(analysis.matchScore)}
                    </h2>
                  </div>

                  <div className="score-badge">
                    {analysis.matchScore}%
                  </div>
                </div>

                <p className="summary">
                  {analysis.summary}
                </p>

                <div className="result-grid">
                  <section className="result-section">
                    <h3>Your strengths</h3>

                    {analysis.matchingSkills.length > 0 ? (
                      <div className="skill-list">
                        {analysis.matchingSkills.map((skill) => (
                          <span
                            className="skill-tag matching"
                            key={skill}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p>
                        No matching skills found yet.
                      </p>
                    )}
                  </section>

                  <section className="result-section">
                    <h3>Skills to work on</h3>

                    {analysis.missingSkills.length > 0 ? (
                      <div className="skill-list">
                        {analysis.missingSkills.map((skill) => (
                          <span
                            className="skill-tag missing"
                            key={skill}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p>
                        No missing skills found.
                      </p>
                    )}
                  </section>
                </div>

                {analysis.learningPriority.length > 0 && (
                  <section className="result-section priority-section">
                    <h3>Your learning priority</h3>

                    <ol className="priority-list">
                      {analysis.learningPriority.map(
                        (skill, index) => (
                          <li key={skill}>
                            <span className="priority-number">
                              {index + 1}
                            </span>

                            <strong>{skill}</strong>
                          </li>
                        )
                      )}
                    </ol>
                  </section>
                )}

                {analysis.recommendations.length > 0 && (
                  <section className="result-section">
                    <h3>Recommended next steps</h3>

                    <div className="recommendations">
                      {analysis.recommendations.map((item) => (
                        <div
                          className="recommendation"
                          key={item.skill}
                        >
                          <strong>{item.skill}</strong>

                          <p>{item.recommendation}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {analysis.interviewQuestions.length > 0 && (
                  <section className="result-section">
                    <h3>Interview preparation</h3>

                    <p className="section-description">
                      Prepare for questions related to the skills
                      this employer is looking for.
                    </p>

                    <div className="interview-questions">
                      {analysis.interviewQuestions.map(
                        (item, index) => (
                          <div
                            className="interview-question"
                            key={`${item.skill}-${index}`}
                          >
                            <span className="question-skill">
                              {item.skill}
                            </span>

                            <p>{item.question}</p>
                          </div>
                        )
                      )}
                    </div>
                  </section>
                )}
              </>
            )}
          </div>
        )}
      </section>

      {saved && (
        <p className="status-message">
          {saved}
        </p>
      )}
    </main>
  );
}

export default App;