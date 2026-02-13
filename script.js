
const paragraph = document.getElementById("paragraph");
const input = document.getElementById("input");
const timeDisplay = document.getElementById("time");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const startBtn = document.getElementById("startBtn");
const scoresList = document.getElementById("scoresList");

let timeLeft = 60;
let totalTime = 60;
let timer = null;

const paragraphs = [
    "Practice typing daily to improve your typing speed and accuracy.",
    "JavaScript makes web pages interactive and dynamic for users.",
    "Consistency and focus are the keys to mastering any skill.",
    "Typing tests help measure your speed in words per minute.",
    "Front end development involves HTML CSS and JavaScript."
];

function loadParagraph() {
    const randomIndex = Math.floor(Math.random() * paragraphs.length);
    paragraph.innerText = paragraphs[randomIndex];
}

function startTest() {
    timeLeft = totalTime;
    timeDisplay.innerText = timeLeft;
    input.value = "";
    input.disabled = false;
    input.focus();
    wpmDisplay.innerText = 0;
    accuracyDisplay.innerText = 0;
    loadParagraph();

    if (timer) clearInterval(timer);

    timer = setInterval(() => {
        timeLeft--;
        timeDisplay.innerText = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            endTest();
        }
    }, 1000);
}

function calculateWPM() {
    const charactersTyped = input.value.length;
    const minutes = (totalTime - timeLeft) / 60;

    if (minutes === 0) return 0;

    const wpm = (charactersTyped / 5) / minutes;
    return Math.round(wpm);
}

function calculateAccuracy() {
    const originalText = paragraph.innerText;
    const typedText = input.value;

    let correct = 0;

    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === originalText[i]) {
            correct++;
        }
    }

    if (typedText.length === 0) return 0;

    return Math.round((correct / typedText.length) * 100);
}

function endTest() {
    input.disabled = true;

    const finalWPM = calculateWPM();
    const finalAccuracy = calculateAccuracy();

    wpmDisplay.innerText = finalWPM;
    accuracyDisplay.innerText = finalAccuracy;

    saveScore(finalWPM);
}

function saveScore(score) {
    let scores = JSON.parse(localStorage.getItem("scores")) || [];

    scores.push(score);
    scores.sort((a, b) => b - a);
    scores = scores.slice(0, 5);

    localStorage.setItem("scores", JSON.stringify(scores));
    displayScores();
}

function displayScores() {
    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    scoresList.innerHTML = "";

    scores.forEach(score => {
        const li = document.createElement("li");
        li.innerText = score + " WPM";
        scoresList.appendChild(li);
    });
}

input.addEventListener("input", () => {
    wpmDisplay.innerText = calculateWPM();
    accuracyDisplay.innerText = calculateAccuracy();

    const originalText = paragraph.innerText;
    const typedText = input.value;
    
    if (typedText === originalText) {
        clearInterval(timer);
        endTest();
    }
});


startBtn.addEventListener("click", startTest);

displayScores();
