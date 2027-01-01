# Career Copilot

Paste your skills and a tech job advert, and Career Copilot shows how well they
match, what you are missing, and what to learn first. Then it lets you practise
the interview.

I built it because it is hard to know whether you are ready to apply for a job
when the advert lists skills you are not sure you have.

![Results for one advert: a 50% match, with matching and missing skills marked](docs/results.webp)

## What it does

- Gives a match score, based on 24 common tech skills
- Marks up the advert: skills you have in yellow, missing ones in pink
- Understands different spellings, such as JS for JavaScript
- Gives you a step to take for each missing skill, starting with the basics
- Asks interview questions in a chat. Type or speak your answer, and it shows
  which points you covered

## What it can't do

It looks for key words using fixed rules, and there is no AI model behind it. So
it can't tell how good you are at a skill, or whether an interview answer is
correct.

## Built with

React and Vite for the frontend (what you see), and Python and Flask for the
backend (the server).

## Run it on your computer

There is no live version yet. You need Git, Python 3 and Node.js. The app has two
parts, so use two terminals and keep both open.

**Get the code**

```bash
git clone https://github.com/clydeopenda-svg/career-copilot.git
cd career-copilot
```

**Terminal 1: the backend**

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

**Terminal 2: the frontend**

```bash
cd frontend
npm install
npm run dev
```

Open <http://localhost:5173>.

## Tests

```bash
cd backend
python -m pytest     # with the virtual environment active
```

GitHub runs these tests, and checks that the frontend builds, on every push.

## For developers

- **Add a skill:** add an entry to [`backend/skills.py`](backend/skills.py).
- **Use another backend address:** copy `frontend/.env.example` to `frontend/.env`
  and set `VITE_API_URL`. Rebuild the frontend after changing it.

| Method | Path | You send | You get |
| --- | --- | --- | --- |
| POST | `/api/analyze` | `profile`, `jobDescription` | Score, missing skills, advice and questions |
| POST | `/api/interview/feedback` | `questionId`, `answer` | Points covered and missed |

## Next steps

- Put it online
- Add suggestions written by AI
