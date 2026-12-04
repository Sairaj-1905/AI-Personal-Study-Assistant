
const $ = (id) => document.getElementById(id);

let activeTask = "chat";
let currentAnswer = "";

const taskConfig = {
  chat: {
    name: "AI Tutor",
    chip: "AI TUTOR",
    title: "Ask your AI tutor",
    description: "Get clear answers, step-by-step explanations and examples for your studies.",
    pageTitle: "Learn smarter, not harder.",
    subtitle: "Ask questions, explore concepts and make your study sessions more productive.",
    label: "What would you like to learn?",
    placeholder: "e.g. Explain the working of an operating system..."
  },

  explain: {
    name: "Topic Explainer",
    chip: "DEEP EXPLANATION",
    title: "Understand every concept",
    description: "Explore definitions, concepts, working processes and related topics.",
    pageTitle: "Turn complex topics into clarity.",
    subtitle: "Understand every subject through structured explanations.",
    label: "Which topic do you want explained?",
    placeholder: "e.g. Explain database normalization..."
  },

  quiz: {
    name: "Quiz Generator",
    chip: "SMART QUIZ",
    title: "Test your knowledge",
    description: "Generate academic MCQs with correct answers and explanations.",
    pageTitle: "Challenge your knowledge.",
    subtitle: "Practice important concepts with AI-generated questions.",
    label: "Enter your quiz topic",
    placeholder: "e.g. Generate a quiz on computer networks..."
  },

  flashcards: {
    name: "Flashcards",
    chip: "QUICK REVISION",
    title: "Create your flashcards",
    description: "Convert important concepts into question-and-answer flashcards.",
    pageTitle: "Revise smarter with flashcards.",
    subtitle: "Remember important concepts with focused revision.",
    label: "Enter your flashcard topic",
    placeholder: "e.g. Create flashcards on JavaScript..."
  },

  planner: {
    name: "Study Planner",
    chip: "STUDY PLANNER",
    title: "Build your study plan",
    description: "Create a structured schedule with goals, breaks and revision.",
    pageTitle: "Plan your path to success.",
    subtitle: "Organize your learning with a realistic study schedule.",
    label: "What do you want to prepare for?",
    placeholder: "e.g. Create a 7-day DBMS study plan..."
  }
};

function setTask(task) {
  if (!taskConfig[task]) return;

  activeTask = task;
  const config = taskConfig[task];

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.task === task);
  });

  $("breadcrumb-task").textContent = config.name;
  $("tool-title").textContent = config.title;
  $("tool-chip").textContent = config.chip;
  $("tool-description").textContent = config.description;
  $("page-title").textContent = config.pageTitle;
  $("page-subtitle").textContent = config.subtitle;
  $("prompt-label").textContent = config.label;
  $("prompt-input").placeholder = config.placeholder;

  $("prompt-input").value = "";
  $("answer-panel").hidden = true;
  $("error-message").hidden = true;

  currentAnswer = "";
}

function renderAnswer(answer) {
  const content = $("answer-content");

  if (typeof marked === "undefined" || typeof DOMPurify === "undefined") {
    content.textContent = answer;
    return;
  }

  const html = marked.parse(answer, {
    gfm: true,
    breaks: true
  });

  content.innerHTML = DOMPurify.sanitize(html);
}

function showError(message) {
  $("error-message").textContent = message;
  $("error-message").hidden = false;
}

async function generate() {
  const prompt = $("prompt-input").value.trim();
  const context = $("context-input").value.trim();

  if (!prompt) {
    showError("Please enter a question or topic first.");
    $("prompt-input").focus();
    return;
  }

  const button = $("submit-button");
  const buttonText = button.querySelector("span");

  button.disabled = true;
  buttonText.textContent = "Generating...";

  $("answer-panel").hidden = true;
  $("error-message").hidden = true;

  try {
    const response = await fetch("/api/study", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        task: activeTask,
        prompt,
        context
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to generate an answer.");
    }

    currentAnswer = data.answer || data.result || "";

    if (!currentAnswer.trim()) {
      throw new Error("The AI returned an empty answer. Please try again.");
    }

    renderAnswer(currentAnswer);

    $("answer-panel").hidden = false;

    $("answer-panel").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  } catch (error) {
    showError(error.message || "Something went wrong. Please try again.");
  } finally {
    button.disabled = false;
    buttonText.textContent = "Generate Answer";
  }
}

async function copyAnswer() {
  if (!currentAnswer) return;

  try {
    await navigator.clipboard.writeText(currentAnswer);
    $("copy-button").innerHTML = "<span>✓</span> Copied";
  } catch {
    showError("Unable to copy. Please select and copy the answer manually.");
  }
}

function getSavedAnswers() {
  try {
    return JSON.parse(localStorage.getItem("studymate_saved") || "[]");
  } catch {
    return [];
  }
}

function saveAnswer() {
  if (!currentAnswer) return;

  const saved = getSavedAnswers();

  const item = {
    id: Date.now(),
    task: activeTask,
    title: $("prompt-input").value.trim().slice(0, 70),
    answer: currentAnswer,
    date: new Date().toLocaleDateString()
  };

  saved.unshift(item);

  try {
    localStorage.setItem("studymate_saved", JSON.stringify(saved));
    renderSavedAnswers();

    $("save-button").innerHTML = "<span>✓</span> Saved";
  } catch {
    showError("Unable to save answer. Browser storage may be full.");
  }
}

function renderSavedAnswers() {
  const saved = getSavedAnswers();

  $("saved-count").textContent = saved.length;

  if (!saved.length) {
    $("saved-list").innerHTML = `
      <div class="empty-saved">
        <span>☆</span>
        <p>No saved answers yet</p>
      </div>
    `;
    return;
  }

  $("saved-list").replaceChildren();

  saved.forEach(item => {
    const button = document.createElement("button");
    button.className = "saved-item";
    button.type = "button";
    button.textContent = item.title || "Saved answer";

    button.addEventListener("click", () => {
      currentAnswer = item.answer;
      activeTask = item.task;

      if (taskConfig[item.task]) {
        setTask(item.task);
      }

      currentAnswer = item.answer;
      $("prompt-input").value = item.title;
      renderAnswer(item.answer);
      $("answer-panel").hidden = false;

      $("answer-panel").scrollIntoView({
        behavior: "smooth"
      });
    });

    $("saved-list").appendChild(button);
  });
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    setTask(button.dataset.task);
  });
});

$("submit-button").addEventListener("click", generate);

$("copy-button").addEventListener("click", copyAnswer);

$("save-button").addEventListener("click", saveAnswer);

$("prompt-input").addEventListener("keydown", event => {
  if (event.ctrlKey && event.key === "Enter") {
    generate();
  }
});

setTask("chat");
renderSavedAnswers();
