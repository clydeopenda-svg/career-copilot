import { useState } from "react";
import MarkedAdvert from "./MarkedAdvert.jsx";

function verdict({ matchScore, matchingSkills, missingSkills }) {
  if (matchingSkills.length + missingSkills.length === 0) return "No skills found";
  if (matchScore >= 80) return "Strong match";
  if (matchScore >= 50) return "Good starting point";
  return "Some gaps to close";
}

function asText({ matchScore, summary, matchingSkills, missingSkills, recommendations, labels }) {
  const names = (skills) => skills.map((skill) => labels[skill]).join(", ") || "none";
  return [
    `Match: ${matchScore}%`,
    summary,
    `Have: ${names(matchingSkills)}`,
    `Missing: ${names(missingSkills)}`,
    ...recommendations.map((item) => `- ${labels[item.skill]}: ${item.recommendation}`),
  ].join("\n");
}

function SkillList({ skills, labels, kind, empty }) {
  if (skills.length === 0) return <p className="quiet">{empty}</p>;
  return (
    <ul className="skills">
      {skills.map((skill) => <li key={skill} className={kind}>{labels[skill]}</li>)}
    </ul>
  );
}

export default function Results({ analysis, advert, headingRef }) {
  const [copyLabel, setCopyLabel] = useState("Copy results");
  const { matchingSkills, missingSkills, labels, recommendations, learningPriority } = analysis;

  async function copy() {
    try {
      await navigator.clipboard.writeText(asText(analysis));
      setCopyLabel("Copied");
    } catch {
      setCopyLabel("Copying was blocked");
    }
    setTimeout(() => setCopyLabel("Copy results"), 2000);
  }

  // Advice for the skills to learn first goes at the top.
  const plan = [...recommendations].sort(
    (a, b) => Number(learningPriority.includes(b.skill)) - Number(learningPriority.includes(a.skill))
  );

  return (
    <section className="results" aria-labelledby="verdict">
      <div className="verdict">
        <p className="score">{analysis.matchScore}<span>%</span></p>
        <div>
          <h2 id="verdict" ref={headingRef} tabIndex={-1}>{verdict(analysis)}</h2>
          <p>{analysis.summary}</p>
        </div>
        <button type="button" className="plain" onClick={copy}>{copyLabel}</button>
      </div>

      <div className="results-columns">
        <div>
          <h3>The advert, marked up</h3>
          <p className="key">
            <mark className="has">You have it</mark> <mark className="gap">Not in your skills yet</mark>
          </p>
          <MarkedAdvert text={advert} mentions={analysis.mentions} matching={matchingSkills} />
        </div>

        <div>
          <h3>You have</h3>
          <SkillList skills={matchingSkills} labels={labels} kind="has" empty="None of the skills in this advert yet." />
          <h3>You're missing</h3>
          <SkillList skills={missingSkills} labels={labels} kind="gap" empty="Nothing. You cover every skill we found." />

          {plan.length > 0 && (
            <>
              <h3>What to do next</h3>
              <ol className="plan">
                {plan.map((item) => (
                  <li key={item.skill}>
                    <strong>{labels[item.skill]}</strong>
                    {item.recommendation}
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
