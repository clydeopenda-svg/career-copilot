// The backend URL comes from VITE_API_URL (see frontend/.env.example) so a
// deployed frontend can reach a deployed backend. The local Flask address is
// only a fallback for development. A trailing slash is removed so the path
// below never ends up with "//".
const API_URL = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:5000"
).replace(/\/+$/, "");

async function post(path, body) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error("Could not connect to the Career Copilot server.");
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

export const analyzeMatch = (profile, jobDescription) =>
  post("/api/analyze", { profile, jobDescription });

export const getFeedback = (questionId, answer) =>
  post("/api/interview/feedback", { questionId, answer });
