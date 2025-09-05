const questionPool = [
  { question: "What is the time complexity of binary search?", answers: ["O(n)", "O(log n)", "O(n^2)", "O(1)"], correct: 1 },
  { question: "Which data structure uses LIFO?", answers: ["Queue", "Stack", "Array", "Linked List"], correct: 1 },
  { question: "What is the output of `print(2 ** 3)` in Python?", answers: ["6", "8", "9", "4"], correct: 1 },
  { question: "Which keyword is used to inherit a class in Java?", answers: ["extends", "implements", "inherits", "super"], correct: 0 },
  { question: "What is the size of an integer in C?", answers: ["2 bytes", "4 bytes", "8 bytes", "Depends on the system"], correct: 3 },
  { question: "Which of the following is a .NET framework language?", answers: ["Python", "C#", "Java", "C++"], correct: 1 },
  { question: "What is the default value of a boolean in Java?", answers: ["true", "false", "null", "0"], correct: 1 },
  { question: "Which sorting algorithm is the fastest in the average case?", answers: ["Bubble Sort", "Merge Sort", "Quick Sort", "Insertion Sort"], correct: 2 },
  { question: "What is the output of `len([1, 2, 3])` in Python?", answers: ["1", "2", "3", "4"], correct: 2 },
  { question: "Which of the following is a Python framework for web development?", answers: ["Django", "Flask", "Both", "None"], correct: 2 },
  { question: "What is the purpose of a constructor in Java?", answers: ["Initialize objects", "Destroy objects", "Call methods", "None of the above"], correct: 0 },
  { question: "Which of the following is a non-linear data structure?", answers: ["Array", "Stack", "Queue", "Graph"], correct: 3 },
  { question: "What is the output of `5 % 2` in Python?", answers: ["1", "2", "0", "5"], correct: 0 },
  { question: "Which of the following is a valid variable name in Python?", answers: ["1var", "_var", "var-name", "var name"], correct: 1 },
  { question: "What is the default access modifier in Java?", answers: ["public", "private", "protected", "package-private"], correct: 3 },
  { question: "Which of the following is a feature of .NET Core?", answers: ["Cross-platform", "Single language support", "No libraries", "None of the above"], correct: 0 },
  { question: "What is the output of `print('Hello' + 'World')` in Python?", answers: ["Hello World", "HelloWorld", "Error", "None"], correct: 1 },
  { question: "Which of the following is a valid Python data type?", answers: ["int", "float", "list", "All of the above"], correct: 3 },
  { question: "What is the purpose of the `super` keyword in Java?", answers: ["Access parent class methods", "Access child class methods", "Override methods", "None of the above"], correct: 0 },
  { question: "Which of the following is a valid C data type?", answers: ["int", "float", "char", "All of the above"], correct: 3 },
];

let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
let timeRemaining = 600; // 10 minutes in seconds

const questionContainer = document.getElementById("question-container");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextButton = document.getElementById("next-btn");
const submitButton = document.getElementById("submit-btn");
const resultContainer = document.getElementById("result-container");
const resultMessage = document.getElementById("result-message");
const scoreElement = document.getElementById("score");
const feedbackElement = document.getElementById("feedback");
const restartButton = document.getElementById("restart-btn");
const timerElement = document.getElementById("timer");

function startQuiz() {
  questions = generateRandomQuestions(20);
  currentQuestionIndex = 0;
  score = 0;
  timeRemaining = 600; // Reset timer to 10 minutes

  resultContainer.classList.add("hidden");
  questionContainer.parentElement.classList.remove("hidden");

  startTimer();
  showQuestion();
}

function generateRandomQuestions(count) {
  const shuffled = questionPool.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;

  currentQuestion.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.classList.add("btn");
    if (index === currentQuestion.correct) {
      button.dataset.correct = true;
    }
    button.addEventListener("click", selectAnswer);
    answersElement.appendChild(button);
  });

  if (currentQuestionIndex === questions.length - 1) {
    submitButton.classList.remove("hidden");
  } else {
    nextButton.classList.remove("hidden");
  }
}

function resetState() {
  nextButton.classList.add("hidden");
  submitButton.classList.add("hidden");
  while (answersElement.firstChild) {
    answersElement.removeChild(answersElement.firstChild);
  }
}

function selectAnswer(e) {
  const selectedButton = e.target;
  const correct = selectedButton.dataset.correct === "true";
  if (correct) {
    score++;
    selectedButton.classList.add("correct");
  } else {
    selectedButton.classList.add("wrong");
  }

  Array.from(answersElement.children).forEach((button) => {
    if (button.dataset.correct) {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
}

function showResult() {
  clearInterval(timerInterval); // Stop the timer
  questionContainer.parentElement.classList.add("hidden");
  resultContainer.classList.remove("hidden");

  resultMessage.textContent =
    score >= 10 ? "Congratulations! You passed!" : "You failed. Try again!";
  scoreElement.textContent = `Your score: ${score} / ${questions.length}`;
  feedbackElement.textContent =
    score >= 15
      ? "Excellent performance!"
      : score >= 10
      ? "Good job! Keep improving."
      : "You need more practice.";
}

function startTimer() {
  timerInterval = setInterval(() => {
    timeRemaining--;
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    timerElement.textContent = `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

    if (timeRemaining <= 0) {
      clearInterval(timerInterval);
      showResult(); // Automatically submit the quiz when time runs out
    }
  }, 1000);
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  showQuestion();
});

submitButton.addEventListener("click", showResult);

restartButton.addEventListener("click", startQuiz);

startQuiz();