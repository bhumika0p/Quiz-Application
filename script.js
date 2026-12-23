
// COMPUTER QUIZ QUESTIONS

const questions = [

{
question: "1. What does HTML stand for?",
options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
answer: 0
},

{
question: "2. Which language is used to style web pages?",
options: ["HTML", "Python", "CSS", "Java"],
answer: 2
},

{
question: "3. Which HTML tag creates a paragraph?",
options: ["<h1>", "<p>", "<div>", "<br>"],
answer: 1
},

{
question: "4. Which tag is used to insert an image?",
options: ["<image>", "<picture>", "<img>", "<src>"],
answer: 2
},

{
question: "5. What is the brain of a computer?",
options: ["Monitor", "Keyboard", "CPU", "Mouse"],
answer: 2
},

{
question: "6. Which language makes web pages interactive?",
options: ["CSS", "HTML", "JavaScript", "SQL"],
answer: 2
},

{
question: "7. Which tag creates the largest heading?",
options: ["<h6>", "<head>", "<h1>", "<heading>"],
answer: 2
},

{
question: "8. Which symbol represents an ID selector in CSS?",
options: [".", "#", "*", "&"],
answer: 1
},

{
question: "9. Which symbol represents a class selector?",
options: ["#", ".", "@", "$"],
answer: 1
},

{
question: "10. Which tag creates a hyperlink?",
options: ["<link>", "<a>", "<href>", "<url>"],
answer: 1
},

{
question: "11. What does CPU stand for?",
options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"],
answer: 0
},

{
question: "12. Which device is used to input text?",
options: ["Monitor", "Keyboard", "Speaker", "Printer"],
answer: 1
},

{
question: "13. What does URL stand for?",
options: ["Uniform Resource Locator", "Universal Reference Link", "User Resource Location", "Uniform Record Link"],
answer: 0
},

{
question: "14. Which tag creates an ordered list?",
options: ["<ul>", "<li>", "<ol>", "<list>"],
answer: 2
},

{
question: "15. Which CSS property changes text colour?",
options: ["font-style", "color", "background", "text-size"],
answer: 1
},

{
question: "16. Which HTML tag creates a table?",
options: ["<table>", "<tab>", "<tr>", "<td>"],
answer: 0
},

{
question: "17. What does RAM stand for?",
options: ["Read Access Memory", "Random Access Memory", "Run Active Memory", "Read Active Machine"],
answer: 1
},

{
question: "18. Which extension is used for JavaScript files?",
options: [".html", ".css", ".js", ".java"],
answer: 2
},

{
question: "19. Which CSS property changes background colour?",
options: ["color", "background-color", "font-color", "bg"],
answer: 1
},

{
question: "20. Which HTML tag creates a line break?",
options: ["<break>", "<lb>", "<br>", "<hr>"],
answer: 2
},

{
question: "21. What does WWW stand for?",
options: ["World Wide Web", "World Web Window", "Wide World Website", "Web World Wide"],
answer: 0
},

{
question: "22. Who originally developed JavaScript?",
options: ["Microsoft", "Netscape", "Google", "Apple"],
answer: 1
},

{
question: "23. Which keyword can declare a variable in JavaScript?",
options: ["int", "let", "define", "string"],
answer: 1
},

{
question: "24. Which HTML tag creates a form?",
options: ["<input>", "<form>", "<button>", "<fieldset>"],
answer: 1
},

{
question: "25. Which CSS property makes text bold?",
options: ["font-weight", "font-size", "text-align", "font-family"],
answer: 0
},

{
question: "26. What does HTTP stand for?",
options: ["Hyper Text Transfer Protocol", "High Transfer Text Program", "Hyper Tool Transfer Process", "Home Text Transfer Protocol"],
answer: 0
},

{
question: "27. Which attribute specifies an image path?",
options: ["href", "src", "alt", "link"],
answer: 1
},

{
question: "28. Which operator performs addition in JavaScript?",
options: ["-", "*", "+", "/"],
answer: 2
},

{
question: "29. Which HTML tag creates a button?",
options: ["<btn>", "<button>", "<click>", "<inputbutton>"],
answer: 1
},

{
question: "30. What does CSS stand for?",
options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"],
answer: 1
},

{
question: "31. Which of these is an operating system?",
options: ["Google Chrome", "Windows", "HTML", "JavaScript"],
answer: 1
},

{
question: "32. Which method displays a message in the browser console?",
options: ["console.log()", "print()", "display()", "message()"],
answer: 0
},

{
question: "33. Which HTML tag defines the webpage title?",
options: ["<body>", "<head>", "<title>", "<h1>"],
answer: 2
},

{
question: "34. What does LAN stand for?",
options: ["Large Area Network", "Local Area Network", "Long Access Network", "Linked Area Network"],
answer: 1
},

{
question: "35. Which CSS property controls space outside an element?",
options: ["padding", "margin", "border", "spacing"],
answer: 1
},

{
question: "36. Which JavaScript function displays a popup message?",
options: ["alert()", "message()", "popup()", "show()"],
answer: 0
},

{
question: "37. Which HTML tag defines a list item?",
options: ["<ol>", "<ul>", "<li>", "<list>"],
answer: 2
},

{
question: "38. What does USB stand for?",
options: ["Universal Serial Bus", "United System Board", "Universal System Backup", "Unique Serial Base"],
answer: 0
},

{
question: "39. Which attribute provides alternative text for an image?",
options: ["src", "href", "alt", "title"],
answer: 2
},

{
question: "40. Which CSS layout system is designed for one-dimensional layouts?",
options: ["Grid", "Flexbox", "Float", "Table"],
answer: 1
}

];


// VARIABLES

let currentQuestion = 0;

let totalScore = 0;

let selected = false;


// HTML ELEMENTS

const questionElement = document.getElementById("question");

const optionsElement = document.getElementById("options");

const nextButton = document.getElementById("next-btn");


// LOAD QUESTION

function loadQuestion() {

    selected = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    document.getElementById("score").textContent =
        `Score: ${totalScore}`;

    document.getElementById("progress").style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    optionsElement.innerHTML = "";

    q.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option";

        button.textContent = option;

        button.type = "button";

        button.onclick = function() {

            selectAnswer(index, button);

        };

        optionsElement.appendChild(button);

    });

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === questions.length - 1
        ? "Finish Quiz ✓"
        : "Next Question →";

}


// SELECT ANSWER

function selectAnswer(index, element) {

    if (selected) return;

    selected = true;

    const correctAnswer = questions[currentQuestion].answer;

    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(option => {

        option.disabled = true;

    });

    if (index === correctAnswer) {

        totalScore++;

        element.classList.add("correct");

    }

    else {

        element.classList.add("wrong");

        allOptions[correctAnswer].classList.add("correct");

    }

    document.getElementById("score").textContent =
        `Score: ${totalScore}`;

    nextButton.disabled = false;

}


// NEXT QUESTION

function nextQuestion() {

    if (!selected) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    }

    else {

        showResult();

    }

}


// SHOW FINAL RESULT

function showResult() {

    document.getElementById("quiz").classList.add("hidden");

    document.getElementById("result").classList.remove("hidden");

    const percentage = Math.round(
        (totalScore / questions.length) * 100
    );

    document.getElementById("final-score").textContent =
        `${totalScore}/${questions.length}`;

    document.getElementById("percentage").textContent =
        `Your Percentage: ${percentage}%`;

    document.getElementById("correct-count").textContent =
        `Correct Answers: ${totalScore}`;

    document.getElementById("wrong-count").textContent =
        `Incorrect Answers: ${questions.length - totalScore}`;

    let message;

    if (percentage >= 80) {

        message = "Excellent! You have great computer knowledge! 🌟";

    }

    else if (percentage >= 60) {

        message = "Good job! Keep learning and improving! 👍";

    }

    else if (percentage >= 40) {

        message = "Not bad! Keep practising! 😊";

    }

    else {

        message = "Keep learning! Practice makes perfect! 💪";

    }

    document.getElementById("message").textContent = message;

    document.getElementById("progress").style.width = "100%";

}


// RESTART QUIZ

function restartQuiz() {

    currentQuestion = 0;

    totalScore = 0;

    document.getElementById("result").classList.add("hidden");

    document.getElementById("quiz").classList.remove("hidden");

    loadQuestion();

}


// BUTTON EVENTS

nextButton.addEventListener("click", nextQuestion);

document.getElementById("restart-btn").addEventListener("click", restartQuiz);


// START QUIZ

loadQuestion();
