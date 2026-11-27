# Career Copilot

Career Copilot is a web application designed to help job seekers understand
how well their skills match a job opportunity.

## Why I am building this

Finding a job can be difficult when you are not sure whether your current
skills match what an employer is looking for.

This project aims to make that process easier by comparing a candidate's
skills with a job description and providing practical feedback.

## Planned features

- Candidate profile
- Job description analysis
- Skill matching that recognises common spellings such as JS, ReactJS, PostgreSQL and REST APIs
- Skill gap recommendations
- Interview preparation
- AI-powered career suggestions

## Configuration

The frontend reads the backend address from `VITE_API_URL`. Copy
`frontend/.env.example` to `frontend/.env` and set it to your backend's URL
(for example your deployed Flask API). When it is not set, the frontend uses
`http://127.0.0.1:5000`, the local Flask development server. Vite reads this
value at build time, so rebuild the frontend after changing it.

## Project status

🚧 Currently in development.