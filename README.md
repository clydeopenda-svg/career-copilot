# Career Copilot

Career Copilot is a web application designed to help job seekers understand
how well their skills match a job opportunity.

## Why I am building this

Finding a job can be difficult when you are not sure whether your current
skills match what an employer is looking for.

This project aims to make that process easier by comparing a candidate's
skills with a job description and providing practical feedback.

## Features

- Match score between your skills and a tech job advert, across 24 skills
- The advert marked up: skills you have in yellow, gaps in pink
- Recognises common spellings such as JS, ReactJS, PostgreSQL and REST APIs
- A plan for each missing skill, fundamentals first
- Interview practice in a chat: type or speak an answer and see which points you covered
- Drafts are remembered in the browser, and results can be copied

The matching and the interview feedback are rule-based. They look for key words,
so they can't judge how good you are at a skill or whether an answer is correct.
No AI model is connected yet.

## Built with

React 19 and Vite on the front end, Flask on the back end, pytest for tests.

## Run it locally

```bash
# Backend, on http://127.0.0.1:5000
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
python app.py            # FLASK_DEBUG=1 python app.py for auto-reload
python -m pytest         # run the tests

# Frontend, in a second terminal
cd frontend
npm install
npm run dev
```

## API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/analyze` | `profile` and `jobDescription` in, score, gaps, advice and questions out |
| POST | `/api/interview/feedback` | `questionId` and `answer` in, points covered and missed out |

To teach it another skill, add an entry to [`backend/skills.py`](backend/skills.py).

## Configuration

The frontend reads the backend address from `VITE_API_URL`. Copy
`frontend/.env.example` to `frontend/.env` and set it to your backend's URL
(for example your deployed Flask API). When it is not set, the frontend uses
`http://127.0.0.1:5000`, the local Flask development server. Vite reads this
value at build time, so rebuild the frontend after changing it.

## Not done yet

- Hosting, so there is no live demo link
- AI-written suggestions
