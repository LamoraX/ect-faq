
// ============================================
// ECT KNOWLEDGE QUIZ - QUIZ ENGINE
// ============================================

const TOTAL_TIME = 20;

let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let incorrect = 0;
let unanswered = 0;

let timeRemaining = TOTAL_TIME;
let timerInterval = null;
let answered = false;

// DOM elements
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

  welcomeScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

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

  // Reset answer buttons
  mythButton.disabled = false;
  factButton.disabled = false;

  mythButton.classList.remove("correct", "incorrect");
  factButton.classList.remove("correct", "incorrect");

  feedback.classList.add("hidden");
  feedback.classList.remove("correct-feedback", "incorrect-feedback");

  nextButton.classList.add("hidden");

  // Start countdown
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

  if (isCorrect) {
    score++;
  } else {
    incorrect++;
  }

  showFeedback(
    isCorrect,
    question,
    selectedAnswer
  );
}


function handleTimeout() {
  if (answered) return;

  answered = true;
  unanswered++;

  const question = quizQuestions[currentQuestionIndex];

  showFeedback(
    false,
    question,
    null
  );
}


// ============================================
// FEEDBACK AND EXPLANATION
// ============================================

function showFeedback(isCorrect, question, selectedAnswer) {

  mythButton.disabled = true;
  factButton.disabled = true;

  // Highlight the correct answer
  const correctButton =
    question.answer === "myth" ? mythButton : factButton;

  correctButton.classList.add("correct");

  // Highlight the incorrect selection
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


// ============================================
// INITIAL STATE
// ============================================

welcomeScreen.classList.remove("hidden");
quizScreen.classList.add("hidden");
resultScreen.classList.add("hidden");
