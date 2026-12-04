# 🎓 AI Personal Study Assistant — StudyMate AI

\<p align="center">
&#x20; \<strong>Your Smart AI-Powered Learning Companion\</strong>
\</p>

\<p align="center">
&#x20; Learn Smarter • Study Better • Achieve More
\</p>

---

## 📌 About the Project

**AI Personal Study Assistant — StudyMate AI** is a student-friendly, AI-powered web application designed to make learning easier, smarter, and more effective.

The platform helps students understand complex academic topics, generate practice quizzes, create flashcards, and organize their study schedules with the assistance of Artificial Intelligence.

Built using HTML, CSS, JavaScript, Node.js, and Express.js, the application connects to an OpenAI-compatible AI API through a secure backend.

StudyMate AI aims to provide students with a simple, interactive, and organized learning environment where they can study different subjects, revise important concepts, and improve their academic productivity.

## 🎯 Project Objectives

The main objectives of StudyMate AI are:

- Make learning easier with Artificial Intelligence.
- Provide clear and structured explanations of academic topics.
- Help students prepare for examinations.
- Generate practice quizzes for self-assessment.
- Create flashcards for effective revision.
- Organize daily study activities.
- Improve students' learning efficiency and productivity.
- Provide multiple study tools in one platform.

## ✨ Features

### 1. 🤖 AI Tutor Chat

- Ask academic questions and receive AI-generated answers.
- Understand difficult concepts through conversational learning.
- Get structured and informative responses.
- Use AI as a learning support tool.

### 2. 📚 Topic Explanations

- Generate simple explanations of complex topics.
- Understand definitions and important concepts.
- Get detailed explanations with practical examples.
- Improve subject understanding through organized content.

### 3. 📝 Quiz Generation

- Generate multiple-choice questions.
- Practice subject-related questions.
- Test your understanding of different topics.
- Use quizzes for examination preparation.

### 4. 🃏 Flashcard Generation

- Generate flashcards for important concepts.
- Revise definitions and key points.
- Support quick learning and memory practice.
- Make revision more interactive.

### 5. 📅 Personalized Study Planner

- Generate personalized study plans.
- Organize learning activities.
- Plan study sessions according to learning requirements.
- Improve time management and study organization.

### 6. 💾 Saved Answers

- Save useful AI-generated answers.
- Store saved content in browser Local Storage.
- Access previously saved study material.
- Keep important explanations available for revision.

### 7. 📋 Copy Answers

- Copy generated answers easily.
- Reuse study content for personal notes.
- Save important explanations outside the application.

### 8. 🎨 Responsive Dashboard

- Clean and organized dashboard.
- User-friendly navigation.
- Responsive layout for different screen sizes.
- Organized sections for different study activities.

### 9. ✍️ Formatted AI Responses

- Display structured AI-generated content.
- Support Markdown headings and subheadings.
- Display bullet points and numbered lists.
- Render tables and code blocks.
- Improve readability of long educational answers.

## 🛠️ Technologies Used

| Technology               | Purpose                                 |
| ------------------------ | --------------------------------------- |
| HTML5                    | Structure of the application            |
| CSS3                     | Styling and responsive design           |
| JavaScript               | Frontend functionality and interactions |
| Node.js                  | Backend runtime environment             |
| Express.js               | Backend server and API routing          |
| OpenAI-Compatible AI API | AI-powered educational responses        |
| Marked.js                | Markdown rendering                      |
| DOMPurify                | Sanitizing rendered HTML                |
| Local Storage            | Saving answers in the browser           |
| dotenv                   | Managing environment variables          |

## 🏗️ System Architecture

StudyMate AI follows a client-server architecture.

```text
        USER
          |
          v
   FRONTEND INTERFACE
    HTML, CSS, JavaScript
          |
          v
    EXPRESS BACKEND
       Node.js
          |
          v
     API ROUTE
     POST /api/study
          |
          v
  OPENAI-COMPATIBLE API
          |
          v
    AI RESPONSE
          |
          v
  RESPONSE PROCESSING
          |
          v
  FRONTEND DISPLAY
          |
          v
       USER
```

### How the Application Works

1. The student opens the StudyMate AI application.
2. The student selects a study tool.
3. The student enters a topic or question.
4. The frontend sends the request to the Express backend.
5. The backend processes the request.
6. The backend communicates with the configured AI provider.
7. The AI provider generates an educational response.
8. The backend returns the response to the frontend.
9. The frontend displays the answer in a formatted layout.
10. The student can copy or save useful answers.

## 📂 Project Structure

```text
AI-Personal-Study-Assistant/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

### File Description

| File                | Description                              |
| ------------------- | ---------------------------------------- |
| `index.html`        | Main frontend structure                  |
| `style.css`         | Application styling                      |
| `app.js`            | Frontend logic and interactions          |
| `server.js`         | Express backend and AI API integration   |
| `.env.example`      | Example environment configuration        |
| `.gitignore`        | Excludes sensitive and unnecessary files |
| `package.json`      | Project dependencies and scripts         |
| `package-lock.json` | Records dependency versions              |
| `README.md`         | Project documentation                    |

## ⚙️ Requirements

Before running the project, make sure you have:

- Node.js 18 or newer.
- npm (Node Package Manager).
- Visual Studio Code or another code editor.
- An API key from an AI provider supporting the OpenAI Chat Completions API format.
- An active internet connection.

## 🚀 Installation and Setup

Follow these steps to run StudyMate AI on your local machine.

### Step 1: Clone the Repository

```bash
git clone https://github.com/Sairaj-1905/AI-Personal-Study-Assistant.git
```

### Step 2: Navigate to the Project Folder

```bash
cd AI-Personal-Study-Assistant
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory by copying `.env.example`.

Add your AI provider configuration:

```env
AI_API_KEY=your_real_api_key
AI_BASE_URL=https://api.openai.com/v1
AI_MODEL=gpt-4o-mini
PORT=3000
```

**Important:** The example values above are for an OpenAI-compatible configuration. If you use another provider, configure its documented base URL and a model available to your account.

### Step 5: Start the Application

```bash
npm start
```

### Step 6: Open the Application

Open your browser and visit:

```text
http://localhost:3000
```

Your StudyMate AI application should now be running locally.

## 🔌 API Integration

StudyMate AI connects to an AI provider through a backend API integration.

### API Endpoint

`POST /api/study`

### Example Request

```json
{
  "task": "explain",
  "prompt": "Explain binary search in simple words",
  "context": "Computer science student"
}
```

### Supported Task Types

| Task         | Description                     |
| ------------ | ------------------------------- |
| `chat`       | AI Tutor conversations          |
| `explain`    | Topic-wise explanations         |
| `quiz`       | Multiple-choice quiz generation |
| `flashcards` | Flashcard generation            |
| `planner`    | Personalized study planning     |

### API Request Flow

```text
Frontend Request
      |
      v
POST /api/study
      |
      v
Backend Validation
      |
      v
AI Provider Request
      |
      v
AI Response
      |
      v
JSON Response
      |
      v
Frontend Rendering
```

## 🔐 API Key Security

Security is important when developing AI-powered applications.

StudyMate AI uses backend environment variables to protect API credentials.

Important security practices:

- Never expose your API key in frontend JavaScript.
- Never place API keys inside HTML or CSS files.
- Store API credentials in the `.env` file.
- Keep `.env` excluded from GitHub using `.gitignore`.
- Never share your private API credentials.
- Use HTTPS when deploying the application.
- Validate incoming API requests on the backend.
- Sanitize generated HTML before displaying it.
- Monitor API usage and provider rate limits.

If an API key is accidentally exposed, revoke it through your provider and generate a replacement.

## 📖 Application Usage Guide

### Using AI Tutor

1. Open the application.
2. Select AI Tutor.
3. Enter your academic question.
4. Submit your question.
5. Read the generated response.

### Using Topic Explanation

1. Select the explanation tool.
2. Enter the topic name.
3. Submit the topic.
4. Review the detailed explanation.

### Generating a Quiz

1. Open the Quiz section.
2. Enter a subject or topic.
3. Generate quiz questions.
4. Practice the generated questions.

### Creating Flashcards

1. Open the Flashcards section.
2. Enter the topic.
3. Generate flashcards.
4. Use them for revision.

### Creating a Study Plan

1. Open the Study Planner.
2. Enter your study requirements.
3. Generate a personalized study plan.
4. Follow the suggested learning schedule.

### Saving Answers

1. Generate an AI response.
2. Select the Save option.
3. Access saved answers later through the saved content section.

## 🧪 Example Use Cases

StudyMate AI can support students in different academic activities.

| Student Activity        | StudyMate AI Tool |
| ----------------------- | ----------------- |
| Understanding DBMS      | Topic Explanation |
| Learning programming    | AI Tutor          |
| Preparing for exams     | Quiz Generation   |
| Revising definitions    | Flashcards        |
| Managing study time     | Study Planner     |
| Keeping important notes | Saved Answers     |

### Example Academic Prompt

```text
Explain Database Management System (DBMS).

Include:
1. Definition
2. Objectives
3. Components
4. Architecture
5. Types
6. Advantages
7. Disadvantages
8. Real-world applications
9. Practical examples
10. Conclusion
```

## 🌍 Real-World Applications

StudyMate AI is designed to support several learning activities:

- **College Students:** Understand technical and academic subjects.
- **Computer Science Students:** Learn programming and database concepts.
- **Exam Preparation:** Practice questions and revise important topics.
- **Self-Learners:** Explore new subjects independently.
- **Daily Learning:** Organize learning activities and improve consistency.

## ⚠️ Troubleshooting

### 1. AI API Key Is Not Configured

**Problem:** The application cannot find the API key.

**Solution:**

- Check whether `.env` exists in the root folder.
- Verify that `AI_API_KEY` contains a valid key.
- Restart the server after changing environment variables.

### 2. 401 Unauthorized

**Problem:** The API provider rejects authentication.

**Solution:**

- Verify the API key.
- Check whether the key is active.
- Confirm that the provider account has API access.

### 3. 404 Model Not Found

**Problem:** The requested AI model is unavailable.

**Solution:**

- Check the model name.
- Verify the provider's API documentation.
- Select a model available to your account.

### 4. 429 Rate Limit

**Problem:** The provider has limited or temporarily restricted API requests.

**Solution:**

- Wait before trying again.
- Check provider usage limits.
- Review account quota and billing settings.

### 5. Server Error

**Problem:** The backend cannot complete the request.

**Solution:**

- Check the terminal for error messages.
- Verify internet connectivity.
- Check API configuration.
- Restart the Node.js server.

### 6. Port Already in Use

**Problem:** Another application is using port 3000.

**Solution:**

- Check which process is using the port.
- Stop the conflicting application or configure another available port.

### 7. fetch Is Not Defined

**Problem:** The Node.js version does not support the required built-in Fetch API.

**Solution:**

- Install Node.js 18 or newer.
- Restart the terminal.
- Verify the version using `node -v`.

## 🔮 Future Enhancements

The following features can be considered for future development:

- User registration and authentication.
- Personalized student dashboards.
- Database integration for persistent storage.
- Cloud synchronization of saved answers.
- PDF notes generation and export.
- Subject-wise learning recommendations.
- Learning progress tracking.
- Quiz performance analytics.
- Study reminders and notifications.
- Multi-language learning support.
- Dark and light themes.
- More advanced AI-powered learning tools.

*These are proposed enhancements, not claims about currently implemented features.*

## 🎓 Educational Benefits

StudyMate AI can help students:

- Understand difficult concepts more easily.
- Practice academic topics regularly.
- Improve revision techniques.
- Organize their learning activities.
- Develop independent learning habits.
- Access AI-powered educational assistance.

## 👨‍💻 Developer

**Sairaj Sakhale**

GitHub: [@Sairaj-1905](https://github.com/Sairaj-1905)

Project: [AI Personal Study Assistant — StudyMate AI](https://github.com/Sairaj-1905/AI-Personal-Study-Assistant)

## 📌 Repository

[View Project on GitHub](https://github.com/Sairaj-1905/AI-Personal-Study-Assistant)

## 📄 License

This project is developed for educational and learning purposes.

A license file can be added to define permissions for distribution, modification, and reuse.

## 🙌 Acknowledgements

- OpenAI-compatible AI API providers for AI integration.
- Node.js and Express.js for backend development.
- Open-source web technologies and libraries.
- Educational resources that support student learning.

---

\<p align="center">   \<strong>Study Smarter. Learn Better. Grow Faster. 🚀\</strong> \</p>

\<p align="center">   Made with ❤️ by Sairaj Sakhale \</p>
