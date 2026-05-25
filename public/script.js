// Remove the hardcoded array and replace it with these state variables
let quizData = []; 
let shuffledQuestions = [];
let currentIdx = 0;
let score = 0;
let lives = 5; 
let userName = "";

const setupScreen = document.getElementById('setup-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const userForm = document.getElementById('user-form');

// Update init to fetch questions from the Express backend
async function init() {
    userForm.addEventListener('submit', handleStart);
    
    try {
        // Fetch data from our new Express API route
        const response = await fetch('/api/questions');
        quizData = await response.json();
    } catch (error) {
        console.error("Error loading quiz questions:", error);
    }
}

// ... Keep all your other existing functions (shuffleQuestions, checkAnswer, etc.) exactly the same!