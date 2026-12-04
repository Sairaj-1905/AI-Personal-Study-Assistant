# AI Personal Study Assistant — StudyMate AI

A student-friendly AI study assistant built with HTML, CSS, JavaScript, Node.js and Express. It connects to an OpenAI-compatible AI API through a secure backend.

## Features

- AI Tutor chat
- Simple topic explanations
- Multiple-choice quiz generation
- Flashcard generation
- Personalized study-plan generation
- Save answers in browser local storage
- Copy generated answers
- Responsive dashboard layout

## Requirements

- Node.js 18 or newer
- An API key from an AI provider that supports the OpenAI Chat Completions API format

## Setup

1. Extract the ZIP file.
2. Open the project folder in VS Code.
3. Open the terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Create your environment file by copying `.env.example` to `.env`.
6. Open `.env` and enter your provider settings:

   ```env
   AI_API_KEY=your_real_api_key
   AI_BASE_URL=https://api.openai.com/v1
   AI_MODEL=gpt-4o-mini
   PORT=3000
   ```

   If you use another OpenAI-compatible provider, use that provider's documented base URL and model name. For example, Groq commonly uses `https://api.groq.com/openai/v1`; check your provider's current documentation for the model available to your account.

7. Start the server:

   ```bash
   npm start
   ```

8. Open this address in your browser:

   `http://localhost:3000`

## Important API key safety

- Never put your API key in `public/app.js`, HTML, CSS, or any frontend code.
- Do not upload your `.env` file to GitHub.
- The `.gitignore` file excludes `.env`.
- If a key is accidentally shared, revoke it with your provider and create a new one.
- API usage may cost money or have rate limits depending on your provider and account.

## Project structure

```text
ai-personal-study-assistant/
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

## API route

`POST /api/study`

Example JSON body:

```json
{
  "task": "explain",
  "prompt": "Explain binary search in simple words",
  "context": "Computer science student"
}
```

Supported `task` values: `chat`, `explain`, `quiz`, `flashcards`, `planner`.

## Troubleshooting

- **AI API key is not configured:** Make sure `.env` exists in the project root and contains a valid key.
- **401 / unauthorized:** Check the API key and provider account.
- **404 / model not found:** Check `AI_BASE_URL` and `AI_MODEL` in your provider dashboard/docs.
- **429 / rate limit:** Wait and try again, or check your provider's quota and billing.
- **fetch is not defined:** Upgrade to Node.js 18 or newer.

## Academic note

Use generated explanations and quizzes as study support. Verify important facts with your class notes, textbooks, or instructor.
