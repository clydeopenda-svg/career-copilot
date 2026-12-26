"""What Career Copilot knows about each skill.

To teach it a new skill, add one entry to SKILLS:

    aliases     other ways CVs and job adverts write the skill
    advice      what to do when the skill is missing
    questions   interview questions, each with the points a good answer
                covers. A point is (what to mention, words that show it).

The order matters: missing skills are suggested for learning in this order,
fundamentals first.
"""

SKILLS = {
    "html": {
        "label": "HTML",
        "aliases": ["html5"],
        "advice": "Build one accessible form and one content page using semantic tags, then check them with a keyboard and a screen reader.",
        "questions": [
            ("What is semantic HTML, and why does it matter?", [
                ("Tags that describe meaning", ["meaning", "describe", "header", "nav", "article", "section", "main"]),
                ("Accessibility", ["accessib", "screen reader", "keyboard"]),
                ("Search engines", ["seo", "search engine", "google"]),
            ]),
        ],
    },
    "css": {
        "label": "CSS",
        "aliases": ["css3", "sass", "scss"],
        "advice": "Rebuild a page you like without a framework, using Flexbox, Grid and one or two breakpoints.",
        "questions": [
            ("When would you use Flexbox, and when would you use CSS Grid?", [
                ("Flexbox works in one direction", ["one dimension", "one-dimension", "row or", "one direction", "single axis", "row or column"]),
                ("Grid handles rows and columns together", ["two dimension", "two-dimension", "rows and columns", "both directions"]),
                ("An example from your own work", ["for example", "navbar", "gallery", "layout", "i used", "i built", "project"]),
            ]),
        ],
    },
    "javascript": {
        "label": "JavaScript",
        "aliases": ["js", "es6", "ecmascript"],
        "advice": "Build a small app without a framework that fetches data, handles errors and updates the page.",
        "questions": [
            ("What is the difference between let, const and var?", [
                ("Block scope versus function scope", ["block", "function scope", "scoped"]),
                ("const can't be reassigned", ["reassign", "constant", "can't change", "cannot change"]),
                ("var is hoisted", ["hoist", "undefined"]),
            ]),
            ("How does asynchronous code work in JavaScript?", [
                ("The event loop", ["event loop", "single thread", "single-thread", "queue"]),
                ("Promises or async/await", ["promise", "await"]),
                ("Handling errors", ["catch", "error", "reject"]),
            ]),
        ],
    },
    "typescript": {
        "label": "TypeScript",
        "aliases": ["ts"],
        "advice": "Convert one of your small JavaScript projects to TypeScript with strict mode switched on.",
        "questions": [
            ("What does TypeScript give you over JavaScript?", [
                ("Static types", ["type"]),
                ("Errors caught before running", ["compile", "before", "early", "build time"]),
                ("Better editor help and safer refactoring", ["autocomplete", "editor", "refactor", "intellisense"]),
            ]),
        ],
    },
    "react": {
        "label": "React",
        "aliases": ["react.js", "reactjs"],
        "advice": "Build a project with several components, form state and data loaded from an API, including loading and error states.",
        "questions": [
            ("What is the difference between props and state in React?", [
                ("Props come from the parent", ["parent", "passed"]),
                ("State belongs to the component", ["own", "inside", "internal", "local", "manage"]),
                ("Changing state re-renders", ["render", "update"]),
            ]),
            ("What is useEffect for, and when would you avoid it?", [
                ("Syncing with something outside React", ["outside", "external", "fetch", "api", "subscription", "side effect"]),
                ("The dependency array", ["dependenc", "array"]),
                ("Cleaning up, or not needing it for derived values", ["clean", "derive", "calculate", "unmount"]),
            ]),
        ],
    },
    "nextjs": {
        "label": "Next.js",
        "aliases": ["next.js"],
        "advice": "Build a small Next.js app with one server-rendered page and one API route, then deploy it.",
        "questions": [
            ("Why choose Next.js over plain React?", [
                ("Server rendering or static pages", ["server", "ssr", "static"]),
                ("Routing built in", ["rout"]),
                ("Speed or SEO", ["seo", "fast", "performance", "speed"]),
            ]),
        ],
    },
    "tailwind": {
        "label": "Tailwind CSS",
        "aliases": ["tailwindcss"],
        "advice": "Restyle one page with Tailwind, moving your colours and spacing into its theme.",
        "questions": [],
    },
    "node": {
        "label": "Node.js",
        "aliases": ["node.js", "nodejs", "express", "expressjs"],
        "advice": "Build a small Node.js API with Express, input validation and proper error responses.",
        "questions": [
            ("Why is Node.js a good fit for web servers?", [
                ("Non-blocking input and output", ["non-blocking", "nonblocking", "asynchronous", "async"]),
                ("Many connections at once", ["many", "concurrent", "connections"]),
                ("One language on both sides", ["same language", "javascript"]),
            ]),
        ],
    },
    "python": {
        "label": "Python",
        "aliases": ["python3"],
        "advice": "Write a small tool that reads a file, cleans the data and handles bad input without crashing.",
        "questions": [
            ("When would you use a list, and when a dictionary?", [
                ("Lists keep order", ["order", "index", "sequence"]),
                ("Dictionaries look up by key", ["key"]),
                ("Lookup speed", ["fast", "speed", "constant", "o(1)", "quick"]),
            ]),
            ("How do you handle errors in Python?", [
                ("try and except", ["try", "except"]),
                ("Catching specific exceptions", ["specific", "valueerror", "typeerror", "keyerror"]),
                ("Logging or a clear message", ["log", "message", "user"]),
            ]),
        ],
    },
    "flask": {
        "label": "Flask",
        "aliases": [],
        "advice": "Build a Flask API with several routes, validation, tests and JSON errors.",
        "questions": [
            ("How would you validate data sent to a Flask endpoint?", [
                ("Check required fields and types", ["required", "missing", "type", "schema", "marshmallow", "pydantic"]),
                ("Return a 400 with a clear message", ["400", "bad request", "message"]),
                ("Never trust the client", ["trust", "client", "secur", "server"]),
            ]),
        ],
    },
    "django": {
        "label": "Django",
        "aliases": ["drf"],
        "advice": "Follow the official Django tutorial, then add login and one feature of your own.",
        "questions": [
            ("When would you pick Django over Flask?", [
                ("Built-in admin, ORM and login", ["admin", "orm", "auth", "built-in", "built in", "batteries"]),
                ("Larger apps with common needs", ["large", "bigger", "structure"]),
                ("Flask is lighter", ["light", "small", "simple", "flexib"]),
            ]),
        ],
    },
    "java": {
        "label": "Java",
        "aliases": ["spring boot", "springboot"],
        "advice": "Build a small Spring Boot API with two endpoints and unit tests.",
        "questions": [],
    },
    "php": {
        "label": "PHP",
        "aliases": ["laravel"],
        "advice": "Build a small Laravel app with login, a database table and form validation.",
        "questions": [],
    },
    "sql": {
        "label": "SQL",
        "aliases": ["mysql", "postgresql", "postgres", "sqlite"],
        "advice": "Practise joins, grouping and indexes on a real dataset, and explain what each query returns.",
        "questions": [
            ("What is the difference between an INNER JOIN and a LEFT JOIN?", [
                ("INNER keeps only matching rows", ["match", "both"]),
                ("LEFT keeps every row from the left table", ["all", "every", "left table"]),
                ("Missing values become NULL", ["null", "empty"]),
            ]),
            ("How would you find duplicate records in a table?", [
                ("GROUP BY", ["group"]),
                ("HAVING COUNT above one", ["having", "count"]),
                ("Preventing them with a unique constraint", ["unique", "constraint", "prevent"]),
            ]),
        ],
    },
    "mongodb": {
        "label": "MongoDB",
        "aliases": ["mongo", "nosql"],
        "advice": "Model the same small app in SQL and in MongoDB, and note what each makes easier.",
        "questions": [],
    },
    "api": {
        "label": "REST APIs",
        "aliases": ["apis", "restful"],
        "advice": "Build an API that uses the right HTTP methods and status codes, then document it.",
        "questions": [
            ("What makes an API RESTful?", [
                ("Resources with their own URLs", ["resource", "url", "endpoint"]),
                ("HTTP methods used for their meaning", ["get", "post", "put", "delete", "method"]),
                ("Stateless requests and status codes", ["stateless", "status code", "404", "200"]),
            ]),
        ],
    },
    "git": {
        "label": "Git",
        "aliases": [],
        "advice": "Use branches and pull requests on your next project, and practise fixing a merge conflict.",
        "questions": [
            ("How do you resolve a merge conflict?", [
                ("Read both versions", ["both", "marker", "compare", "<<<"]),
                ("Agree the right result, asking the author if needed", ["ask", "team", "author", "decide", "choose"]),
                ("Test before committing", ["test", "run", "commit"]),
            ]),
        ],
    },
    "github": {
        "label": "GitHub",
        "aliases": [],
        "advice": "Give your best repositories a clear README, a live link and tests that run on every push.",
        "questions": [
            ("What makes a pull request easy to review?", [
                ("Small and focused", ["small", "focus", "one thing"]),
                ("A clear description", ["descri", "explain", "why"]),
                ("Tests or screenshots", ["test", "screenshot"]),
            ]),
        ],
    },
    "testing": {
        "label": "Testing",
        "aliases": ["pytest", "jest", "unit test", "unit tests", "vitest", "cypress", "playwright", "test automation"],
        "advice": "Add tests to a project you already have, starting with the part that would hurt most if it broke.",
        "questions": [
            ("How do you decide what to test?", [
                ("The riskiest or most used parts", ["risk", "important", "critical", "most used"]),
                ("Edge cases and bad input", ["edge", "invalid", "bad input", "empty"]),
                ("Bugs you have already fixed", ["bug", "regression"]),
            ]),
        ],
    },
    "docker": {
        "label": "Docker",
        "aliases": ["containers", "containerisation", "containerization"],
        "advice": "Write a Dockerfile for one of your apps and run it with its database using Docker Compose.",
        "questions": [
            ("What problem does Docker solve?", [
                ("The same environment everywhere", ["same", "consistent", "works on my machine", "environment"]),
                ("App and dependencies packaged together", ["package", "dependenc", "image"]),
                ("Lighter than a virtual machine", ["virtual machine", "vm", "light"]),
            ]),
        ],
    },
    "cicd": {
        "label": "CI/CD",
        "aliases": ["ci/cd", "continuous integration", "github actions", "gitlab ci", "jenkins"],
        "advice": "Add a GitHub Actions workflow that runs your tests on every push.",
        "questions": [],
    },
    "aws": {
        "label": "Cloud (AWS, Azure, GCP)",
        "aliases": ["amazon web services", "azure", "gcp", "google cloud", "ec2", "s3"],
        "advice": "Deploy one app to a cloud free tier, and set a billing alert first.",
        "questions": [],
    },
    "linux": {
        "label": "Linux",
        "aliases": ["ubuntu", "bash", "unix"],
        "advice": "Set up a small Linux server, deploy an app to it and read its logs from the command line.",
        "questions": [],
    },
    "agile": {
        "label": "Agile teamwork",
        "aliases": ["scrum", "kanban", "sprint", "sprints", "jira"],
        "advice": "Run your next project from a simple board with small tasks, and write down how a team would review them.",
        "questions": [],
    },
}
