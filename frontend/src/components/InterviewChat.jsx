import { useEffect, useRef, useState } from "react";
import { getFeedback } from "../api.js";

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

function describe({ covered, missed }) {
  if (missed.length === 0) return { text: "You touched on every point I was listening for.", missed };
  if (covered.length === 0) return { text: "I didn't hear the main points yet. A good answer also mentions:", missed };
  return { text: `You covered: ${covered.join("; ")}. To make it stronger, mention:`, missed };
}

// A practice interview. Questions and feedback come from the backend's own
// question bank, not from an AI model.
export default function InterviewChat({ questions }) {
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState([{ from: "coach", text: questions[0].question }]);
  const [answer, setAnswer] = useState("");
  const [answered, setAnswered] = useState(false);
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [error, setError] = useState("");
  const recognition = useRef(null);
  const log = useRef(null);

  const isLast = step === questions.length - 1;

  useEffect(() => {
    log.current.scrollTop = log.current.scrollHeight;
  }, [messages]);

  useEffect(() => () => recognition.current?.abort(), []);

  async function send(event) {
    event.preventDefault();
    const text = answer.trim();
    if (!text || busy) return;

    recognition.current?.abort();
    setBusy(true);
    setError("");
    try {
      const feedback = await getFeedback(questions[step].id, text);
      setMessages((all) => [...all, { from: "you", text }, { from: "coach", ...describe(feedback) }]);
      setAnswer("");
      setAnswered(true);
    } catch (problem) {
      setError(problem.message);
    } finally {
      setBusy(false);
    }
  }

  function next() {
    const nextStep = isLast ? 0 : step + 1;
    const question = { from: "coach", text: questions[nextStep].question };
    setMessages((all) => (isLast ? [question] : [...all, question]));
    setStep(nextStep);
    setAnswered(false);
    setError("");
  }

  function toggleMic() {
    if (listening) {
      recognition.current.stop();
      return;
    }
    const mic = new SpeechRecognition();
    mic.lang = "en-KE";
    mic.continuous = true;
    const before = answer ? `${answer.trim()} ` : "";
    mic.onresult = (event) => {
      setAnswer(before + Array.from(event.results, (result) => result[0].transcript).join(" "));
    };
    mic.onerror = (event) => {
      if (event.error === "not-allowed") setError("The microphone is blocked. Allow it in your browser, or type instead.");
    };
    mic.onend = () => setListening(false);
    recognition.current = mic;
    mic.start();
    setListening(true);
  }

  return (
    <section className="practice" aria-labelledby="practice-title">
      <div className="practice-intro">
        <h2 id="practice-title">Practise the interview</h2>
        <p>
          Answer as you would in the room. The coach listens for the points a good answer
          covers. It checks key words, so it can't tell you whether an answer is correct.
        </p>
        <p className="quiet">Question {step + 1} of {questions.length}</p>
      </div>

      <div className="chat">
        <div className="chat-log" ref={log} role="log" aria-label="Interview practice" tabIndex={0}>
          {messages.map((message, index) => (
            <div key={index} className={`message ${message.from}`}>
              <p>{message.text}</p>
              {message.missed?.length > 0 && (
                <ul>{message.missed.map((point) => <li key={point}>{point}</li>)}</ul>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={send}>
          <label className="visually-hidden" htmlFor="answer">Your answer</label>
          <textarea
            id="answer"
            rows="3"
            maxLength={5000}
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder={answered ? "Try again with those points, or move on" : "Type your answer"}
          />
          {error && <p className="error" role="alert">{error}</p>}
          <div className="chat-buttons">
            {SpeechRecognition && (
              <button type="button" className="plain" onClick={toggleMic} aria-pressed={listening}>
                {listening ? "Stop listening" : "Speak instead"}
              </button>
            )}
            <button type="button" className="plain" onClick={next}>
              {isLast ? "Start again" : answered ? "Next question" : "Skip"}
            </button>
            <button type="submit" className="solid" disabled={busy || !answer.trim()}>
              {busy ? "Checking..." : "Send"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
