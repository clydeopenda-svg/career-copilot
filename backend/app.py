from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
import os
import re

from skills import SKILLS

load_dotenv()

app = Flask(__name__)
CORS(app)


MAX_TEXT_LENGTH = 20_000


def skill_pattern(skill):
    # Longest first, so "Node.js" is matched whole rather than as "Node".
    terms = sorted([skill, *SKILLS[skill]["aliases"]], key=len, reverse=True)
    alternatives = "|".join(re.escape(term) for term in terms)

    # Excluding a preceding dot stops the "js" in "Node.js" from counting as
    # JavaScript, which a plain \b would allow.
    return re.compile(rf"(?<![\w.])(?:{alternatives})\b", re.IGNORECASE)


SKILL_PATTERNS = {skill: skill_pattern(skill) for skill in SKILLS}


def contains_skill(text, skill):
    return SKILL_PATTERNS[skill].search(text) is not None


def find_mentions(text, skills):
    """Where each skill is written in the text, for highlighting it there."""
    mentions = []
    end_of_last = 0

    found = sorted(
        (match.start(), -match.end(), skill)
        for skill in skills
        for match in SKILL_PATTERNS[skill].finditer(text)
    )

    for start, negative_end, skill in found:
        if start >= end_of_last:
            mentions.append({"start": start, "end": -negative_end, "skill": skill})
            end_of_last = -negative_end

    return mentions


def get_match_summary(match_score, matching, missing):
    if not matching and not missing:
        return "We couldn't find any skills we recognise in this advert. Paste the requirements section, or check that it's a technical role."

    total = len(matching) + len(missing)
    counted = f"You show {len(matching)} of the {total} skills this advert mentions."

    if not missing:
        return f"{counted} Apply, and lead with your strongest project."
    if match_score >= 50:
        return f"{counted} Worth applying. Be ready to talk about {SKILLS[missing[0]]['label']}."
    return f"{counted} Close a gap or two first, or add skills you have but left out."


def get_recommendations(missing_skills):
    return [
        {"skill": skill, "recommendation": SKILLS[skill]["advice"]}
        for skill in missing_skills
    ]


def get_interview_questions(required_skills):
    questions = [
        {"id": f"{skill}-{index}", "skill": skill, "question": question}
        for skill in required_skills
        for index, (question, _points) in enumerate(SKILLS[skill]["questions"])
    ]

    # Ask one question about each skill before asking a second about any.
    questions.sort(key=lambda item: item["id"].rsplit("-", 1)[1])
    return questions[:8]


def find_question(question_id):
    skill, _, index = str(question_id).rpartition("-")
    try:
        return SKILLS[skill]["questions"][int(index)]
    except (KeyError, IndexError, ValueError):
        return None


def get_ai_config():
    return {
        "provider": os.getenv("AI_PROVIDER", ""),
        "model": os.getenv("AI_MODEL", ""),
        "configured": bool(os.getenv("AI_API_KEY")),
    }


@app.route("/")
def home():
    return jsonify({
        "message": "Career Copilot API is running"
    })


@app.route("/api/ai-status")
def ai_status():
    config = get_ai_config()

    return jsonify({
        "provider": config["provider"],
        "model": config["model"],
        "configured": config["configured"],
    })


@app.route("/api/analyze", methods=["POST"])
def analyze():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "error": "Request data is required."
        }), 400

    profile = data.get("profile")
    job_description = data.get("jobDescription")

    if not isinstance(profile, str) or not isinstance(job_description, str):
        return jsonify({
            "error": "Both profile and job description are required."
        }), 400

    profile = profile.strip()
    job_description = job_description.strip()

    if not profile or not job_description:
        return jsonify({
            "error": "Both profile and job description are required."
        }), 400

    if max(len(profile), len(job_description)) > MAX_TEXT_LENGTH:
        return jsonify({"error": "Please keep each text under 20,000 characters."}), 400

    required_skills = [
        skill
        for skill in SKILLS
        if contains_skill(job_description, skill)
    ]

    matching_skills = [
        skill
        for skill in required_skills
        if contains_skill(profile, skill)
    ]

    missing_skills = [
        skill
        for skill in required_skills
        if not contains_skill(profile, skill)
    ]

    if required_skills:
        match_score = round(
            (len(matching_skills) / len(required_skills)) * 100
        )
    else:
        match_score = 0

    summary = get_match_summary(match_score, matching_skills, missing_skills)
    recommendations = get_recommendations(missing_skills)
    # SKILLS lists fundamentals first, and missing_skills keeps that order.
    learning_priority = missing_skills[:3]
    interview_questions = get_interview_questions(required_skills)

    return jsonify({
        "matchScore": match_score,
        "summary": summary,
        "matchingSkills": matching_skills,
        "missingSkills": missing_skills,
        "recommendations": recommendations,
        "learningPriority": learning_priority,
        "interviewQuestions": interview_questions,
        "labels": {skill: SKILLS[skill]["label"] for skill in required_skills},
        "mentions": find_mentions(job_description, required_skills),
    })


@app.route("/api/interview/feedback", methods=["POST"])
def interview_feedback():
    """Say which points of a good answer were covered.

    This looks for key words, so it can't judge whether an answer is right.
    """
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": "Request data is required."}), 400

    question = find_question(data.get("questionId"))
    answer = data.get("answer")

    if question is None:
        return jsonify({"error": "Unknown question."}), 404
    if not isinstance(answer, str) or not answer.strip():
        return jsonify({"error": "Write an answer first."}), 400
    if len(answer) > MAX_TEXT_LENGTH:
        return jsonify({"error": "That answer is too long."}), 400

    text = answer.lower()
    covered, missed = [], []
    for point, words in question[1]:
        said = any(re.search(rf"(?<!\w){re.escape(word)}", text) for word in words)
        (covered if said else missed).append(point)

    return jsonify({"covered": covered, "missed": missed})


if __name__ == "__main__":
    app.run(debug=os.getenv("FLASK_DEBUG") == "1")
