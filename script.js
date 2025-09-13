// Define the quiz questions in an array of objects
const questions = [
    {
        question: "What is the primary purpose of a JavaScript 'closure'?",
        answers: [
            { text: "To create a private variable", correct: true },
            { text: "To speed up code execution", correct: false },
            { text: "To connect to a database", correct: false },
            { text: "To handle asynchronous operations", correct: false },
        ]
    },
    {
        question: "Which CSS property is used to make an element responsive to the viewport size?",
        answers: [
            { text: "font-size", correct: false },
            { text: "color", correct: false },
            { text: "media queries", correct: true },
            { text: "border-radius", correct: false },
        ]
    },
    {
        question: "In JavaScript, what does '===' check for?",
        answers: [
            { text: "Equality of value only", correct: false },
            { text: "Equality of both value and type", correct: true },
            { text: "Assignment of a value", correct: false },
            { text: "Reference to the same memory location", correct: false },
        ]
    },
    {
        question: "What does the 'fetch()' API in JavaScript return?",
        answers: [
            { text: "A JSON object", correct: false },
            { text: "A Promise", correct: true },
            { text: "A string with data", correct: false },
            { text: "An XML document", correct: false },
        ]
    }
];

// Get references to DOM elements
const quizContainer = document.getElementById('quiz-container');
const questionElement = document.getElementById('question');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const scoreBox = document.getElementById('score-box');
const finalScoreElement = document.getElementById('final-score');
const restartButton = document.getElementById('restart-btn');

let currentQuestionIndex = 0;
let score = 0;

// Function to start the quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreBox.classList.add('hidden');
    quizContainer.querySelector('.question-box').classList.remove('hidden');
    nextButton.innerHTML = "Next";
    showQuestion();
}

// Function to display a question
function showQuestion() {
    resetState();
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

// Function to reset the state for the next question
function resetState() {
    nextButton.style.display = 'none';
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Function to handle the user selecting an answer
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('incorrect');
    }

    // Disable all buttons after one is clicked and show the correct answer
    Array.from(answerButtonsElement.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add('correct');
        }
        button.disabled = true;
    });
    nextButton.style.display = 'block';
}

// Function to handle the next button click
function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

// Function to display the final score
function showScore() {
    quizContainer.querySelector('.question-box').classList.add('hidden');
    scoreBox.classList.remove('hidden');
    finalScoreElement.innerText = `You scored ${score} out of ${questions.length}!`;
}

// Event listeners
nextButton.addEventListener('click', () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

restartButton.addEventListener('click', startQuiz);

// Initial call to start the quiz
startQuiz();