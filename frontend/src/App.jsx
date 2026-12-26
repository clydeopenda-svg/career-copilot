import { useRef, useState } from "react";
import { analyzeMatch } from "./api.js";
import InterviewChat from "./components/InterviewChat.jsx";
import Results from "./components/Results.jsx";
import { useDraft } from "./useDraft.js";

const EXAMPLE = {
  profile:
    "I build web apps with React, JavaScript, HTML and CSS on the front end and Python with Flask on the back end. I store data in SQLite, use Git every day, and test my APIs with pytest.",
  job: "Junior Full-Stack Developer, Nairobi (hybrid)\n\nYou will build features across our React and Node.js apps and design REST APIs backed by PostgreSQL.\n\nWe're looking for:\n- Solid JavaScript, and TypeScript or a willingness to learn it\n- Comfortable with Git and code review\n- Some experience with Docker and CI/CD\n- Happy working in an agile team",
};

export default function App() {
  const [profile, setProfile] = useDraft("career-copilot:profile");
  const [job, setJob] = useDraft("career-copilot:job");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const verdictRef = useRef(null);

  const isEmpty = !profile && !job;

  function edit(setValue) {
    return (event) => {
      setValue(event.target.value);
      setResult(null);
      setError("");
    };
  }

  function fillExample() {
    setProfile(EXAMPLE.profile);
    setJob(EXAMPLE.job);
    setResult(null);
    setError("");
  }

  function clearAll() {
    setProfile("");
    setJob("");
    setResult(null);
    setError("");
  }

  async function analyze(event) {
    event.preventDefault();
    const advert = job.trim();
    if (!profile.trim() || !advert) {
      setError("Fill in both boxes first: your skills and the job advert.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const analysis = await analyzeMatch(profile.trim(), advert);
      setResult({ analysis, advert, id: Date.now() });
      requestAnimationFrame(() => verdictRef.current?.focus());
    } catch (problem) {
      setResult(null);
      setError(problem.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <header className="top">
        <p className="brand">Career Copilot</p>
        <button type="button" className="plain" onClick={isEmpty ? fillExample : clearAll}>
          {isEmpty ? "Try an example" : "Clear both boxes"}
        </button>
      </header>

      <main>
        <h1>
          See where you <mark className="has">fit the job</mark> before you apply
        </h1>
        <p className="intro">
          Paste your skills and a tech job advert. See what you already have, what's
          missing, and practise the questions they're likely to ask.
        </p>

        <form className="inputs" onSubmit={analyze}>
          <div className="field">
            <label htmlFor="profile">Your skills and experience</label>
            <textarea
              id="profile"
              rows="10"
              maxLength={20000}
              value={profile}
              onChange={edit(setProfile)}
              placeholder="Paste your CV, or list what you know: React, Python, Git..."
            />
          </div>
          <div className="field">
            <label htmlFor="job">The job advert</label>
            <textarea
              id="job"
              rows="10"
              maxLength={20000}
              value={job}
              onChange={edit(setJob)}
              placeholder="Paste the whole advert, requirements included"
            />
          </div>
          <div className="actions">
            <button type="submit" className="solid" disabled={loading}>
              {loading ? "Checking..." : "Check my match"}
            </button>
            <p className="quiet">Your drafts are saved in this browser. The server doesn't keep them.</p>
          </div>
          {error && <p className="error" role="alert">{error}</p>}
        </form>

        {result && (
          <>
            <Results analysis={result.analysis} advert={result.advert} headingRef={verdictRef} />
            {result.analysis.interviewQuestions.length > 0 && (
              <InterviewChat key={result.id} questions={result.analysis.interviewQuestions} />
            )}
          </>
        )}
      </main>
    </>
  );
}
