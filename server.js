const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// 1. Move your quiz data here to protect it from the client side
const quizData = [
    { q: "What does HTML stand for?", a: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Text Magic Layout"], c: 0 },
    { q: "Which element is used for a line break?", a: ["<break>", "<lb>", "<br>"], c: 2 },
    { q: "Which attribute specifies an image's path?", a: ["href", "src", "link"], c: 1 },
    { q: "Correct HTML for a checkbox?", a: ["<input type='check'>", "<checkbox>", "<input type='checkbox'>"], c: 2 },
    { q: "Which tag is used for a bulleted list?", a: ["<ul>", "<ol>", "<list>"], c: 0 },
    { q: "HTML element for the footer?", a: ["<bottom>", "<footer>", "<section>"], c: 1 },
    { q: "What does CSS stand for?", a: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System"], c: 1 },
    { q: "Property used to change font size?", a: ["font-style", "text-size", "font-size"], c: 2 },
    { q: "How to select an element with id 'demo'?", a: [".demo", "#demo", "demo"], c: 1 },
    { q: "CSS property for bold text?", a: ["font-weight: bold", "text-decoration: bold", "font: bold"], c: 0 },
    { q: "Default value for 'position'?", a: ["relative", "static", "fixed"], c: 1 },
    { q: "Which property adds space inside a border?", a: ["margin", "spacing", "padding"], c: 2 },
    { q: "How to make text uppercase?", a: ["text-transform: uppercase", "font-variant: capital", "text-style: upper"], c: 0 },
    { q: "Which keyword declares a constant?", a: ["var", "let", "const"], c: 2 },
    { q: "How to write 'Hello' in an alert?", a: ["msg('Hello')", "alert('Hello')", "console.log('Hello')"], c: 1 },
    { q: "How do you create a function?", a: ["function myFunc()", "function:myFunc()", "create myFunc()"], c: 0 },
    { q: "Which operator checks value and type?", a: ["==", "=", "==="], c: 2 },
    { q: "How to select element by ID in JS?", a: ["getElement('id')", "document.getElementById('id')", "queryID('id')"], c: 1 },
    { q: "Which event occurs when a user clicks?", a: ["onmouseclick", "onhover", "onclick"], c: 2 },
    { q: "Which is a JavaScript data type?", a: ["Boolean", "Float", "Decimal"], c: 0 }
];

app.use(express.static(path.join(__dirname, 'public')));

// 2. Create an API endpoint that the frontend can call to get data
app.get('/api/questions', (req, res) => {
    res.json(quizData);
});

app.listen(PORT, () => {
    console.log(`Quiz app is running at http://localhost:${PORT}`);
});

module.exports = app;