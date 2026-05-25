// Quiz questions and answers
const quizData = [
    // HTML related questions
    { q: "What does HTML stand for?", a: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Magic Layout"], c: 0 },
    { q: "Which element is used for a line break?", a: ["<break>", "<lb>", "<br>"], c: 2 },
    { q: "Which attribute specifies an image's path?", a: ["href", "src", "link"], c: 1 },
    { q: "Correct HTML for a checkbox?", a: ["<input type='check'>", "<checkbox>", "<input type='checkbox'>"], c: 2 },
    { q: "Which tag is used for a bulleted list?", a: ["<ul>", "<ol>", "<list>"], c: 0 },
    { q: "HTML element for the footer?", a: ["<bottom>", "<footer>", "<section>"], c: 1 },

    // CSS related questions
    { q: "What does CSS stand for?", a: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System"], c: 1 },
    { q: "Property used to change font size?", a: ["font-style", "text-size", "font-size"], c: 2 },
    { q: "How to select an element with id 'demo'?", a: [".demo", "#demo", "demo"], c: 1 },
    { q: "CSS property for bold text?", a: ["font-weight: bold", "text-decoration: bold", "font: bold"], c: 0 },
    { q: "Default value for 'position'?", a: ["relative", "static", "fixed"], c: 1 },
    { q: "Which property adds space inside a border?", a: ["margin", "spacing", "padding"], c: 2 },
    { q: "How to make text uppercase?", a: ["text-transform: uppercase", "font-variant: capital", "text-style: upper"], c: 0 },

    // JavaScript related questions
    { q: "Which keyword declares a constant?", a: ["var", "let", "const"], c: 2 },
    { q: "How to write 'Hello' in an alert?", a: ["msg('Hello')", "alert('Hello')", "console.log('Hello')"], c: 1 },
    { q: "How do you create a function?", a: ["function myFunc()", "function:myFunc()", "create myFunc()"], c: 0 },
    { q: "Which operator checks value and type?", a: ["==", "=", "==="], c: 2 },
    { q: "How to select element by ID in JS?", a: ["getElement('id')", "document.getElementById('id')", "queryID('id')"], c: 1 },
    { q: "Which event occurs when a user clicks?", a: ["onmouseclick", "onhover", "onclick"], c: 2 },
    { q: "Which is a JavaScript data type?", a: ["Boolean", "Float", "Decimal"], c: 0 }
];

// App state variables
let currentIdx = 0;
let score = 0;
let lives = 5; 
let userName = "";

// Select HTML elements
const setupScreen = document.getElementById('setup-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const userForm = document.getElementById('user-form');

// Start the app
function init() {
    userForm.addEventListener('submit', handleStart);
}

// Validate form input
function handleStart(e) {
    e.preventDefault();

    const nameInput = document.getElementById('username');
    const errorMsg = document.getElementById('error-message');

    // Check username length
    if (nameInput.value.trim().length < 2) {
        errorMsg.classList.remove('hidden');
    } else {
        // Save username
        userName = nameInput.value;

        // Show quiz screen
        setupScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');

        // Load first question
        renderQuestion();
    }
}

// Display question and answers
function renderQuestion() {
    const container = document.getElementById('question-container');
    const data = quizData[currentIdx];
    
    // Update progress text
    document.getElementById('progress').textContent = `Q${currentIdx + 1} / ${quizData.length}`;
    
    // Clear old question
    container.textContent = "";

    // Create question heading
    const h2 = document.createElement('h2');
    h2.textContent = data.q;
    container.appendChild(h2);

    // Create answer buttons
    data.a.forEach((text, index) => {
        const btn = document.createElement('button');

        btn.className = "option-btn";
        btn.textContent = text;

        // Check selected answer
        btn.addEventListener('click', () => checkAnswer(index));

        container.appendChild(btn);
    });
}

// Check user answer
function checkAnswer(choice) {

    // Correct answer
    if (choice === quizData[currentIdx].c) {
        score++;

        // Update score display
        document.getElementById('score-display').textContent = `Score: ${score}`;
    } 
    
    // Wrong answer
    else {
        lives--;
        updateLivesUI();
    }

    // Move to next question
    currentIdx++;

    // Continue quiz if lives remain
    if (currentIdx < quizData.length && lives > 0) {
        renderQuestion();
    } else {
        endQuiz();
    }
}

// Update hearts display
function updateLivesUI() {
    const hearts = "❤️".repeat(lives);

    document.getElementById('lives-display').textContent =
        lives > 0 ? hearts : "💀 Game Over";
}

// Show final result
function endQuiz() {

    // Hide quiz screen
    quizScreen.classList.add('hidden');

    // Show results screen
    resultsScreen.classList.remove('hidden');
    
    // Calculate percentage
    const percent = Math.round((score / quizData.length) * 100);

    // Display result details
    document.getElementById('percent-text').textContent = `${percent}%`;

    document.getElementById('result-status').textContent =
        lives === 0 ? "Out of Lives!" : "Quiz Complete!";

    document.getElementById('final-msg').textContent =
        `${userName}, you answered ${score} out of ${quizData.length} correctly.`;
}

// Run app
init();