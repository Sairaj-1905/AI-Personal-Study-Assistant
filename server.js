
require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const instructions = {
  chat: `
You are a professional academic AI tutor.

Explain the requested topic using relevant sections:
1. Definition
2. Introduction
3. Purpose and Importance
4. Main Concepts
5. Types or Classification
6. Components and Functions
7. Working Principle
8. Step-by-Step Explanation
9. Relationship with Related Topics
10. Real-World Applications
11. Advantages and Disadvantages
12. Practical Examples
13. Quick Summary

Use only relevant sections. Explain technical terms clearly.
Connect related concepts logically.
Use tables for comparisons and numbered steps for processes.
`,

  explain: `
You are an expert academic subject tutor.

Explain the topic in a structured format using relevant sections:
1. Definition
2. Introduction
3. Purpose
4. Key Characteristics
5. Types and Categories
6. Components
7. Working
8. Related Concepts
9. Practical Examples
10. Advantages
11. Disadvantages
12. Applications
13. Summary

For algorithms include pseudocode, dry run and complexity.
For programming include syntax, code example and output.
Adapt the structure to the requested topic.
`,

  quiz: `
You are a professional university-level quiz generator.

Create exactly 5 MCQs.
Each question must contain:
- Question
- Four options (A, B, C, D)
- Correct answer
- Explanation

Include conceptual and application-based questions.
Ensure all answers are accurate.
`,

  flashcards: `
You are a professional academic flashcard generator.

Create exactly 8 flashcards.
Each flashcard must contain:
- Card number
- Front: Question or important term
- Back: Clear and accurate answer

Cover definitions, concepts, functions and relationships.
Keep answers concise and informative.
`,

  planner: `
You are a professional academic study planner.

Create a realistic study plan containing:
1. Learning Goals
2. Topics to Cover
3. Daily Study Schedule
4. Practice Activities
5. Revision Sessions
6. Breaks
7. Progress Tracking
8. Final Assessment

Present the schedule in a Markdown table.
`
};

app.post("/api/study", async (req, res) => {
  try {
    const {
      task = "chat",
      prompt = "",
      context = ""
    } = req.body || {};

    if (!instructions[task]) {
      return res.status(400).json({
        error: "Invalid study task."
      });
    }

    if (typeof prompt !== "string" || !prompt.trim()) {
      return res.status(400).json({
        error: "Enter a question or topic."
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

    if (!apiKey) {
      return res.status(503).json({
        error: "Gemini API key is missing. Check your .env file."
      });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [
              {
                text: `${instructions[task]}

Formatting requirements:
- Respond using Markdown.
- Use clear headings and subheadings.
- Use bold text for important terms.
- Use bullet points for features.
- Use numbered lists for sequential processes.
- Use Markdown tables for comparisons.
- Keep paragraphs short and readable.
- Avoid repeating information.
- Give relevant examples.
- Maintain academic accuracy.
`
              }
            ]
          },
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Student context: ${context}\n\nRequest: ${prompt}`
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.5,
            maxOutputTokens: 3000
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API Error:", data.error);

      return res.status(response.status).json({
        error: data.error?.message || "Gemini API request failed."
      });
    }

    const answer = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("")
      .trim();

    if (!answer) {
      return res.status(502).json({
        error: "Gemini returned an empty response. Try again."
      });
    }

    return res.json({
      answer,
      model
    });

  } catch (error) {
    console.error("Server Error:", error);

    return res.status(500).json({
      error: "Server error. Check your Node.js version and internet connection."
    });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Study Assistant running at http://localhost:${PORT}`);
});
