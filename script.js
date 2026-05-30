const statementElement = document.getElementById("statement");
const optionButtons = document.getElementById("options").children;
const explanationElement = document.getElementById("explanation");
const nextButton = document.getElementById("next-btn");
const scoreElement = document.getElementById("score");

const facts = [
  {
    statement: "JavaScript is the same as Java",
    answer: "false",
    explanation: "JavaScript and Java are completely different programming languages."
  },

  {
    statement: "Arrays in JavaScript can store multiple values",
    answer: "true",
    explanation: "Arrays are used to store collections of values."
  },

  {
    statement: "CSS is used to add interactivity to websites",
    answer: "false",
    explanation: "JavaScript adds interactivity while CSS handles styling."
  },

  {
    statement: "The === operator checks both value and data type",
    answer: "true",
    explanation: "=== is the strict equality operator."
  },

  {
    statement: "HTML is a programming language",
    answer: "false",
    explanation: "HTML is a markup language, not a programming language."
  }
];

let currentQuestionIndex = 0;
let score = 0;

const disable = (buttonElement) =>
  buttonElement.setAttribute("disabled", "");

const enable = (buttonElement) =>
  buttonElement.removeAttribute("disabled");

function showQuestion() {

  const currentFact = facts[currentQuestionIndex];

  statementElement.textContent = currentFact.statement;

  explanationElement.textContent = "";

  for (const optionButton of optionButtons) {
    enable(optionButton);

    optionButton.classList.remove("correct");
    optionButton.classList.remove("incorrect");
  }
}

function isCorrect(guess) {
  return guess === facts[currentQuestionIndex].answer;
}

for (const optionButton of optionButtons) {

  optionButton.addEventListener("click", () => {

    const guessedValue = optionButton.value;

    explanationElement.textContent =
      facts[currentQuestionIndex].explanation;

    for (const button of optionButtons) {
      disable(button);
    }

    if (isCorrect(guessedValue)) {

      optionButton.classList.add("correct");

      score++;
      scoreElement.textContent = score;

    } else {

      optionButton.classList.add("incorrect");

    }

  });

}

nextButton.addEventListener("click", () => {

  currentQuestionIndex++;

  if (currentQuestionIndex < facts.length) {

    showQuestion();

  } else {

    statementElement.textContent =
      "Quiz Completed!";

    explanationElement.textContent =
      `Your final score is ${score} out of ${facts.length}.`;

    nextButton.style.display = "none";

    for (const button of optionButtons) {
      button.style.display = "none";
    }
  }

});

showQuestion();