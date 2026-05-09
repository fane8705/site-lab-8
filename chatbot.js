// QUESTIONS ARRAY

let questions = [

    {
        question: "Do you feel happy?",
        options: {
            a: "Yes",
            b: "No"
        },

        correctAnswer: "a",
        correctResponse: "Super!",
        incorrectResponse: "I am sorry"
    },

    {
        question: "Do you like web development?",
        options: {
            a: "Yes",
            b: "No"
        },

        correctAnswer: "a",
        correctResponse: "Nice! HTML and CSS are fun!",
        incorrectResponse: "Maybe you will like it later."
    },

    {
        question: "Is JavaScript difficult?",
        options: {
            a: "Yes",
            b: "No"
        },

        correctAnswer: "a",
        correctResponse: "Yes, but practice helps a lot!",
        incorrectResponse: "Great confidence!"
    }

];

// CURRENT QUESTION INDEX

let currentQuestionIndex = 0;

// DOM ELEMENTS

let chatContainer = document.getElementById("chat-container");

let chatForm = document.getElementById("chat-form");

let userInput = document.getElementById("user-input");

// DISPLAY FIRST QUESTION

displayQuestion();

// FUNCTION DISPLAY QUESTION

function displayQuestion() {

    let currentQuestion = questions[currentQuestionIndex];

    let optionsHTML = Object.keys(currentQuestion.options)
    .map(key => `${key}. ${currentQuestion.options[key]}`)
    .join(" ");

    let botResponse = document.createElement("div");

    botResponse.classList.add("message");

    botResponse.innerHTML =
    `<strong>Bot:</strong> ${currentQuestion.question} ${optionsHTML}`;

    chatContainer.appendChild(botResponse);
}

// SCROLL FUNCTION

function scrollChatContainerToBottom() {

    chatContainer.scrollTop = chatContainer.scrollHeight;
}

// FORM EVENT

chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let userResponse = userInput.value.toLowerCase();

    // USER MESSAGE

    let userMessage = document.createElement("div");

    userMessage.classList.add("message");

    userMessage.innerHTML =
    `<strong>You:</strong> ${userResponse}`;

    chatContainer.appendChild(userMessage);

    // BOT RESPONSE

    let currentQuestion = questions[currentQuestionIndex];

    let botResponse = document.createElement("div");

    botResponse.classList.add("message");

    botResponse.innerHTML = `<strong>Bot:</strong> `;

    if (userResponse === currentQuestion.correctAnswer) {

        botResponse.innerHTML += currentQuestion.correctResponse;

    } else {

        botResponse.innerHTML += currentQuestion.incorrectResponse;
    }

    chatContainer.appendChild(botResponse);

    // NEXT QUESTION

    currentQuestionIndex =
    (currentQuestionIndex + 1) % questions.length;

    // CLEAR INPUT

    userInput.value = "";

    // SHOW NEXT QUESTION

    displayQuestion();

    // AUTO SCROLL

    scrollChatContainerToBottom();
});