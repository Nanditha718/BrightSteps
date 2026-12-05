
// =====================================
// BRIGHTSTEPS - APPLICATION DATA
// =====================================

const alphabetData = [
    ["A", "Apple"], ["B", "Ball"], ["C", "Cat"],
    ["D", "Dog"], ["E", "Elephant"], ["F", "Fan"],
    ["G", "Grapes"], ["H", "House"], ["I", "Ice"],
    ["J", "Jug"], ["K", "Kite"], ["L", "Lion"],
    ["M", "Moon"], ["N", "Nest"], ["O", "Owl"],
    ["P", "Pen"], ["Q", "Queen"], ["R", "Rose"],
    ["S", "Sun"], ["T", "Tap"], ["U", "Umbrella"],
    ["V", "Van"], ["W", "Watch"], ["X", "X-ray"],
    ["Y", "Yak"], ["Z", "Zip"]
];

const numberWords = [
    "One", "Two", "Three", "Four", "Five",
    "Six", "Seven", "Eight", "Nine", "Ten",
    "Eleven", "Twelve", "Thirteen", "Fourteen",
    "Fifteen", "Sixteen", "Seventeen", "Eighteen",
    "Nineteen", "Twenty"
];

const colourData = [
    "Black", "Blue", "Brown", "Green", "Orange",
    "Pink", "Purple", "Red", "White", "Yellow"
];

const shapeData = [
    "Circle", "Square", "Rectangle", "Triangle"
];

// =====================================
// QUIZ OPTIONS
// =====================================

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

function makeOptions(correct, allOptions) {
    const others = allOptions.filter(
        item => String(item).toLowerCase() !== String(correct).toLowerCase()
    );

    return shuffle([...shuffle(others).slice(0, 3), correct]);
}

// =====================================
// ALPHABET LESSONS
// =====================================

const alphabetLessons = alphabetData.map(([letter, word]) => ({
    picture: `images/${letter.toLowerCase()}.jpeg`,
    word: `${letter} for ${word}`,
    description: `${letter} is for ${word}.`,
    audio: `${letter} for ${word}`,
    video: `videos/${letter.toLowerCase()}.mp4`,
    question: `Which letter starts the word ${word}?`,
    options: makeOptions(letter, alphabetData.map(item => item[0])),
    answer: letter
}));

// =====================================
// NUMBER LESSONS
// =====================================

const numberLessons = numberWords.map((word, index) => {
    const number = index + 1;

    return {
        picture: `images/${number}.jpeg`,
        word: word,
        description: word,
        audio: word,
        video: `videos/${number}.mp4`,
        question: "What number is this?",
        options: makeOptions(
            number,
            Array.from({length: 20}, (_, i) => i + 1)
        ),
        answer: number
    };
});

// =====================================
// COLOUR LESSONS
// =====================================

const colourLessons = colourData.map(colour => ({
    picture: `images/${colour.toLowerCase()}.jpeg`,
    word: colour,
    description: `This is the colour ${colour}.`,
    audio: `This is the colour ${colour}.`,
    video: `videos/${colour.toLowerCase()}.mp4`,
    question: "Which colour is this?",
    options: makeOptions(colour, colourData),
    answer: colour
}));

// =====================================
// SHAPE LESSONS
// =====================================

const shapeLessons = shapeData.map(shape => ({
    picture: `images/${shape.toLowerCase()}.jpeg`,
    word: shape,
    description: `This is a ${shape}.`,
    audio: `This is a ${shape}.`,
    video: `videos/${shape.toLowerCase()}.mp4`,
    question: "Which shape is this?",
    options: makeOptions(shape, shapeData),
    answer: shape
}));

// =====================================
// MODULES
// =====================================

const modules = [
    {name: "Alphabets", emoji: "🔤", lessons: alphabetLessons},
    {name: "Numbers", emoji: "🔢", lessons: numberLessons},
    {name: "Colours", emoji: "🎨", lessons: colourLessons},
    {name: "Shapes", emoji: "🔺", lessons: shapeLessons}
];

// =====================================
// APPLICATION STATE
// =====================================

let currentModule = null;
let currentLessonIndex = 0;
let currentLesson = null;
let videoElement = null;

let completedModules = JSON.parse(
    localStorage.getItem("brightStepsCompleted") || "[]"
);

// =====================================
// PAGE NAVIGATION
// =====================================

function showPage(pageId) {
    stopAudio();

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}

// =====================================
// HOME PAGE
// =====================================


function loadModules() {
    const grid = document.getElementById("moduleGrid");
    grid.innerHTML = "";

    modules.forEach((module, index) => {
        const isCompleted = completedModules.includes(module.name);

        const card = document.createElement("div");
        card.className = isCompleted
            ? "module-card module-completed"
            : "module-card";

        card.innerHTML = `
            <div class="module-emoji">${module.emoji}</div>
            <h3>${module.name}</h3>
            <p>${module.lessons.length} Lessons</p>

            <div class="module-status ${isCompleted ? "done" : "pending"}">
                ${isCompleted ? "✓ Completed" : "Not completed"}
            </div>

            <button onclick="openModule(${index})">
                ${isCompleted ? "Learn Again" : "Start Learning"}
            </button>
        `;

        grid.appendChild(card);
    });

    updateProgress();
}

// =====================================
// OPEN MODULE
// =====================================

function openModule(index) {
    currentModule = modules[index];
    currentLessonIndex = 0;

    showPage("lesson");
    loadLesson();
}

// =====================================
// LOAD LESSON
// =====================================

function loadLesson() {
    stopAudio();

    currentLesson = currentModule.lessons[currentLessonIndex];

    document.getElementById("lessonTitle").textContent =
        currentModule.name;

    document.getElementById("lessonPicture").src =
        currentLesson.picture;

    document.getElementById("lessonPicture").alt =
        currentLesson.word;

    document.getElementById("lessonWord").textContent =
        currentLesson.word;

    document.getElementById("lessonDescription").textContent =
        currentLesson.description;

    document.getElementById("questionText").textContent =
        currentLesson.question;

    document.getElementById("feedback").textContent = "";

    document.getElementById("nextButton").style.display = "none";

    displayOptions();

    // Start the video and narration together.
    startLessonMedia();
}

// =====================================
// AUTOMATIC VIDEO AND AUDIO
// =====================================

function startLessonMedia() {
    const videoArea = document.getElementById("videoArea");

    videoArea.innerHTML = "";

    videoElement = document.createElement("video");

    videoElement.src = currentLesson.video;
    videoElement.controls = true;
    videoElement.autoplay = true;
    videoElement.playsInline = true;
    videoElement.preload = "auto";
    videoElement.muted = false;

    videoElement.style.width = "100%";
    videoElement.style.height = "280px";
    videoElement.style.objectFit = "contain";

    videoElement.onerror = function() {
        videoArea.innerHTML =
            "<p>Video not available. Please check the GitHub filename.</p>";
    };

    videoArea.appendChild(videoElement);

    // Start video and narration at the same time.
    const videoPromise = videoElement.play();

    if (videoPromise) {
        videoPromise.catch(() => {
            // If sound autoplay is blocked, try muted video.
            if (videoElement) {
                videoElement.muted = true;
                videoElement.play().catch(() => {});
            }
        });
    }

    playAudio();
}

// =====================================
// AUDIO NARRATION
// =====================================

function playAudio() {
    if (!currentLesson || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(
        currentLesson.audio
    );

    utterance.rate = 0.85;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
}

function stopAudio() {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    if (videoElement) {
        videoElement.pause();
        videoElement = null;
    }
}

// =====================================
// QUIZ OPTIONS
// =====================================

function displayOptions() {
    const container = document.getElementById("answerOptions");

    container.innerHTML = "";

    currentLesson.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;
        button.onclick = () => checkAnswer(option);

        container.appendChild(button);
    });
}

// =====================================
// CHECK ANSWER
// =====================================

function checkAnswer(selected) {
    const feedback = document.getElementById("feedback");

    const correct = String(currentLesson.answer).toLowerCase();
    const chosen = String(selected).toLowerCase();

    document.querySelectorAll("#answerOptions button").forEach(button => {
        button.disabled = true;
    });

    if (chosen === correct) {
        feedback.textContent = "Correct! Well done! 🎉";
        feedback.style.color = "green";
    } else {
        feedback.textContent = "Good try! Keep learning!";
        feedback.style.color = "red";
    }

    document.getElementById("nextButton").style.display = "inline-block";
}

// =====================================
// NEXT LESSON
// =====================================

function nextLesson() {
    stopAudio();

    if (currentLessonIndex < currentModule.lessons.length - 1) {
        currentLessonIndex++;
        loadLesson();
    } else {
        completeModule();
    }
}

// =====================================
// COMPLETE MODULE
// =====================================


function completeModule() {
    stopAudio();

    if (!completedModules.includes(currentModule.name)) {
        completedModules.push(currentModule.name);
    }

    localStorage.setItem(
        "brightStepsCompleted",
        JSON.stringify(completedModules)
    );

    showPage("home");
    loadModules();

    const message = document.getElementById("completionMessage");

    if (message) {
        message.textContent =
            `🎉 Congratulations! You completed ${currentModule.name}!`;
        message.style.display = "block";
    }
}

// =====================================
// PROGRESS
// =====================================


function updateProgress() {
    const completed = modules.filter(module =>
        completedModules.includes(module.name)
    ).length;

    const percentage = Math.round((completed / modules.length) * 100);

    document.getElementById("progressText").textContent =
        `${completed} of ${modules.length} modules completed`;

    document.getElementById("progressBar").style.width =
        `${percentage}%`;

    const details = document.getElementById("progressDetails");
    details.innerHTML = "";

    modules.forEach(module => {
        const isCompleted = completedModules.includes(module.name);

        const card = document.createElement("div");
        card.className = isCompleted
            ? "progress-card progress-done"
            : "progress-card";

        const lessonCount = isCompleted ? module.lessons.length : 0;
        const lessonPercentage = isCompleted ? 100 : 0;

        card.innerHTML = `
            <div class="progress-card-heading">
                <span class="progress-emoji">${module.emoji}</span>
                <span class="progress-status ${
                    isCompleted ? "status-done" : "status-pending"
                }">
                    ${isCompleted ? "Completed ✓" : "Not completed"}
                </span>
            </div>

            <h3>${module.name}</h3>

            <p>${lessonCount} / ${module.lessons.length} lessons completed</p>

            <div class="individual-progress">
                <div style="width:${lessonPercentage}%"></div>
            </div>

            <strong>${lessonPercentage}%</strong>
        `;

        details.appendChild(card);
    });
}

// =====================================
// RESET PROGRESS
// =====================================


function resetProgress() {
    completedModules = [];

    localStorage.removeItem("brightStepsCompleted");

    loadModules();
    updateProgress();

    const message = document.getElementById("resetMessage");

    if (message) {
        message.textContent = "Your learning progress has been reset.";
        message.style.display = "block";
    }
}

// =====================================
// INITIALIZE
// =====================================

document.addEventListener("DOMContentLoaded", () => {
    loadModules();
});

function hideMessages() {
    document.querySelectorAll(".temporary-message").forEach(message => {
        message.style.display = "none";
    });
}
