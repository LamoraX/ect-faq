// ============================================
// ECT KNOWLEDGE QUIZ - QUIZ ENGINE
// ============================================

const TOTAL_TIME = 20;

const API_BASE =
  "https://ect-quiz-leaderboard-api.aromalfeb15.workers.dev";

const reviewScreen = document.getElementById("reviewScreen");
const reviewList = document.getElementById("reviewList");
const reviewSummary = document.getElementById("reviewSummary");

const reviewAnswersButton =
  document.getElementById("reviewAnswersButton");

const backToResultsButton =
  document.getElementById("backToResultsButton");  

let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let incorrect = 0;
let unanswered = 0;

let timeRemaining = TOTAL_TIME;
let timerInterval = null;
let answered = false;

let quizStartTime = null;
let completionDurationMs = 0;

let userAnswers = [];


// ============================================
// DOM ELEMENTS
// ============================================

const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultScreen = document.getElementById("resultScreen");

const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");

const questionCounter = document.getElementById("questionCounter");
const scoreDisplay = document.getElementById("scoreDisplay");
const progressBar = document.getElementById("progressBar");

const timerDisplay = document.getElementById("timer");
const questionText = document.getElementById("questionText");

const mythButton = document.getElementById("mythButton");
const factButton = document.getElementById("factButton");

const feedback = document.getElementById("feedback");
const feedbackTitle = document.getElementById("feedbackTitle");
const feedbackText = document.getElementById("feedbackText");

const nextButton = document.getElementById("nextButton");

const leaderboardForm = document.getElementById("leaderboardForm");
const nicknameInput = document.getElementById("nicknameInput");
const submitScoreButton = document.getElementById("submitScoreButton");
const submitStatus = document.getElementById("submitStatus");


// ============================================
// SHUFFLE QUESTIONS
// ============================================

function shuffleQuestions(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}


// ============================================
// START / RESTART QUIZ
// ============================================

function startQuiz() {
  clearInterval(timerInterval);

  quizQuestions = shuffleQuestions(questions);

  currentQuestionIndex = 0;
  score = 0;
  incorrect = 0;
  unanswered = 0;

  userAnswers = [];  // Reset previous answers

  quizStartTime = Date.now();
  completionDurationMs = 0;

  submitStatus.textContent = "";
  submitScoreButton.disabled = false;
  submitScoreButton.textContent = "Submit my score";
  leaderboardForm.reset();

  leaderboardForm.hidden = false;
  document.querySelector(".leaderboard-submit").classList.remove("submitted");

  welcomeScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  reviewScreen.classList.add("hidden");

  showQuestion();
}


// ============================================
// DISPLAY QUESTION
// ============================================

function showQuestion() {
  clearInterval(timerInterval);

  answered = false;

  const question = quizQuestions[currentQuestionIndex];

  questionCounter.textContent =
    `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;

  scoreDisplay.textContent = `Score: ${score}`;

  progressBar.style.width =
    `${(currentQuestionIndex / quizQuestions.length) * 100}%`;

  questionText.textContent = question.statement;

  mythButton.disabled = false;
  factButton.disabled = false;

  mythButton.classList.remove("correct", "incorrect");
  factButton.classList.remove("correct", "incorrect");

  feedback.classList.add("hidden");
  feedback.classList.remove("correct-feedback", "incorrect-feedback");

  nextButton.classList.add("hidden");

  startTimer();
}


// ============================================
// TIMER
// ============================================

function startTimer() {
  clearInterval(timerInterval);

  timeRemaining = TOTAL_TIME;
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    timeRemaining--;

    updateTimerDisplay();

    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      handleTimeout();
    }
  }, 1000);
}


function updateTimerDisplay() {
  timerDisplay.textContent = timeRemaining;

  timerDisplay.classList.toggle(
    "warning",
    timeRemaining <= 3
  );
}


// ============================================
// ANSWER HANDLING
// ============================================

function selectAnswer(selectedAnswer) {
  if (answered) return;

  answered = true;
  clearInterval(timerInterval);

  const question = quizQuestions[currentQuestionIndex];

  const isCorrect = selectedAnswer === question.answer;

  userAnswers.push({
    selectedAnswer,
    isCorrect
  });

  if (isCorrect) {
    score++;
  } else {
    incorrect++;
  }
  
  showFeedback(isCorrect, question, selectedAnswer);
}


function handleTimeout() {
  if (answered) return;

  answered = true;
  unanswered++;

  userAnswers.push({
    selectedAnswer: null,
    isCorrect: false
  });

  const question = quizQuestions[currentQuestionIndex];

  showFeedback(false, question, null);
}


// ============================================
// FEEDBACK AND EXPLANATION
// ============================================

function showFeedback(isCorrect, question, selectedAnswer) {

  mythButton.disabled = true;
  factButton.disabled = true;

  const correctButton =
    question.answer === "myth" ? mythButton : factButton;

  correctButton.classList.add("correct");

  if (selectedAnswer && !isCorrect) {
    const selectedButton =
      selectedAnswer === "myth" ? mythButton : factButton;

    selectedButton.classList.add("incorrect");
  }

  feedback.classList.remove(
    "hidden",
    "correct-feedback",
    "incorrect-feedback"
  );

  if (selectedAnswer === null) {
    feedbackTitle.textContent = "⏰ Time's up!";
    feedback.classList.add("incorrect-feedback");
  } else if (isCorrect) {
    feedbackTitle.textContent = "✓ Correct!";
    feedback.classList.add("correct-feedback");
  } else {
    feedbackTitle.textContent = "✕ Not quite!";
    feedback.classList.add("incorrect-feedback");
  }

  const correctLabel =
    question.answer === "myth" ? "MYTH" : "FACT";

  const explanationPrefix =
    selectedAnswer === null
      ? `The correct answer is ${correctLabel}. `
      : `Correct answer: ${correctLabel}. `;

  feedbackText.textContent =
    explanationPrefix + question.explanation;

  scoreDisplay.textContent = `Score: ${score}`;

  nextButton.textContent =
    currentQuestionIndex === quizQuestions.length - 1
      ? "View Results →"
      : "Next Question →";

  nextButton.classList.remove("hidden");
}


// ============================================
// NEXT QUESTION
// ============================================

function nextQuestion() {
  if (!answered) return;

  currentQuestionIndex++;

  if (currentQuestionIndex < quizQuestions.length) {
    showQuestion();
  } else {
    showResults();
  }
}


// ============================================
// RESULTS SCREEN
// ============================================

function showResults() {
  clearInterval(timerInterval);

  completionDurationMs = Date.now() - quizStartTime;

  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  progressBar.style.width = "100%";

  document.getElementById("finalScore").textContent = score;
  document.getElementById("correctCount").textContent = score;
  document.getElementById("wrongCount").textContent = incorrect;
  document.getElementById("unansweredCount").textContent = unanswered;

  const resultHeading = document.getElementById("resultHeading");
  const resultMessage = document.getElementById("resultMessage");

  if (score > 10) {
    resultHeading.textContent = "Excellent work! 🎉";

    resultMessage.textContent =
      "You know quite a bit about ECT. Your understanding can help challenge misconceptions and support informed conversations about treatment.";
  } else {
    resultHeading.textContent = "Every question is a learning opportunity! 🌱";

    resultMessage.textContent =
      "Don't worry about the score. You've learned something new about ECT today. Explore our FAQs to learn more!";
  }

  loadLeaderboard();
}

// ============================================
// ANSWER REVIEW
// ============================================

function showAnswerReview() {
  clearInterval(timerInterval);

  resultScreen.classList.add("hidden");
  reviewScreen.classList.remove("hidden");

  reviewList.replaceChildren();

  reviewSummary.textContent =
    `${score} correct · ${incorrect} incorrect · ${unanswered} unanswered`;

  quizQuestions.forEach((question, index) => {
    const response = userAnswers[index];

    const selectedAnswer = response.selectedAnswer;
    const correctAnswer = question.answer;

    const isCorrect = response.isCorrect;
    const isUnanswered = selectedAnswer === null;

    const card = document.createElement("article");

    card.className = "review-card";

    if (isUnanswered) {
      card.classList.add("review-unanswered");
    } else if (isCorrect) {
      card.classList.add("review-correct");
    } else {
      card.classList.add("review-incorrect");
    }

    const heading = document.createElement("div");
    heading.className = "review-card-heading";

    const number = document.createElement("span");
    number.className = "review-number";
    number.textContent = `Question ${index + 1}`;

    const status = document.createElement("span");
    status.className = "review-status";

    if (isUnanswered) {
      status.textContent = "Unanswered";
    } else if (isCorrect) {
      status.textContent = "✓ Correct";
    } else {
      status.textContent = "✕ Incorrect";
    }

    heading.append(number, status);

    const statement = document.createElement("h3");
    statement.className = "review-question";
    statement.textContent = question.statement;

    const yourAnswer = document.createElement("p");
    yourAnswer.className = "review-answer";

    yourAnswer.textContent =
      `Your answer: ${selectedAnswer
        ? selectedAnswer.toUpperCase()
        : "Not answered"}`;

    const correct = document.createElement("p");
    correct.className = "review-correct-answer";

    correct.textContent =
      `Correct answer: ${correctAnswer.toUpperCase()}`;

    const explanation = document.createElement("p");
    explanation.className = "review-explanation";
    explanation.textContent = question.explanation;

    const explanationLabel = document.createElement("strong");
    explanationLabel.textContent = "Explanation";

    const explanationBlock = document.createElement("div");
    explanationBlock.className = "review-explanation-block";

    explanationBlock.append(explanationLabel, explanation);

    card.append(
      heading,
      statement,
      yourAnswer,
      correct,
      explanationBlock
    );

    reviewList.appendChild(card);
  });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


function returnToResults() {
  reviewScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// ============================================
// LEADERBOARD - LOAD
// ============================================

async function loadLeaderboard() {
  const containers = [
    {
      list: document.getElementById("leaderboardListWelcome"),
      status: document.getElementById("leaderboardStatusWelcome")
    },
    {
      list: document.getElementById("leaderboardListResults"),
      status: document.getElementById("leaderboardStatusResults")
    }
  ];

  containers.forEach(({ list, status }) => {
    if (list) list.replaceChildren();
    if (status) status.textContent = "Loading leaderboard...";
  });

  try {
    const response = await fetch(`${API_BASE}/leaderboard`);

    if (!response.ok) {
      throw new Error("Leaderboard request failed.");
    }

    const data = await response.json();

    if (!data.success || !Array.isArray(data.entries)) {
      throw new Error("Invalid leaderboard response.");
    }

    containers.forEach(({ list, status }) => {
      if (!list || !status) return;

      list.replaceChildren();

      if (data.entries.length === 0) {
        status.textContent =
          "No entries yet. Be the first to join the leaderboard!";
        return;
      }

      status.textContent = "";

      data.entries.forEach((entry, index) => {
        const item = document.createElement("li");
        item.className = "leaderboard-entry";

        const rank = document.createElement("span");
        rank.className = "leaderboard-rank";
        rank.textContent = index + 1;

        const name = document.createElement("span");
        name.className = "leaderboard-name";
        name.textContent = entry.nickname;

        const scoreValue = document.createElement("span");
        scoreValue.className = "leaderboard-score";
        scoreValue.textContent = `${entry.score}/15`;

        const time = document.createElement("span");
        time.className = "leaderboard-time";
        time.textContent = formatDuration(entry.duration_ms);

        item.append(rank, name, scoreValue, time);
        list.appendChild(item);
      });
    });

  } catch (error) {
    containers.forEach(({ list, status }) => {
      if (list) list.replaceChildren();
      if (status) {
        status.textContent =
          "Unable to load the leaderboard. Please try again.";
      }
    });

    console.error("Leaderboard error:", error);
  }
}


// ============================================
// LEADERBOARD - SUBMIT SCORE
// ============================================

async function submitScore(event) {
  event.preventDefault();

  const nickname = nicknameInput.value.trim().replace(/\s+/g, " ");

  if (nickname.length < 2 || [...nickname].length > 20) {
    submitStatus.textContent =
      "Nickname must be between 2 and 20 characters.";
    return;
  }

  submitScoreButton.disabled = true;
  submitScoreButton.textContent = "Submitting...";
  submitStatus.textContent = "Submitting your score...";

  try {
    const response = await fetch(`${API_BASE}/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nickname,
        score,
        durationMs: completionDurationMs
      })
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || "Could not submit your score.");
    }

    submitStatus.textContent =
    "✓ Score submitted! Your best result is now recorded.";

    submitScoreButton.textContent = "Submitted";

    leaderboardForm.hidden = true;
    document.querySelector(".leaderboard-submit").classList.add("submitted");

    await loadLeaderboard();

  } catch (error) {
    submitStatus.textContent =
      error.message || "Submission failed. Please try again.";

    submitScoreButton.disabled = false;
    submitScoreButton.textContent = "Try again";
  }
}


// ============================================
// FORMATTING
// ============================================

function formatDuration(durationMs) {
  const totalSeconds = Math.floor(durationMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }

  return `${seconds}s`;
}


// ============================================
// EVENT LISTENERS
// ============================================

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", startQuiz);

mythButton.addEventListener("click", () => {
  selectAnswer("myth");
});

factButton.addEventListener("click", () => {
  selectAnswer("fact");
});

nextButton.addEventListener("click", nextQuestion);

leaderboardForm.addEventListener("submit", submitScore);

reviewAnswersButton.addEventListener("click", showAnswerReview);

backToResultsButton.addEventListener("click", returnToResults);

document.getElementById("refreshLeaderboardButton")
  .addEventListener("click", loadLeaderboard);

document.getElementById("refreshLeaderboardResultsButton")
  .addEventListener("click", loadLeaderboard);


// ============================================
// INITIAL STATE
// ============================================

welcomeScreen.classList.remove("hidden");
quizScreen.classList.add("hidden");
resultScreen.classList.add("hidden");

loadLeaderboard();

reviewScreen.classList.add("hidden");