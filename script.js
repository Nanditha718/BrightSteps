
// =====================================
// BRIGHTSTEPS - APPLICATION DATA
// =====================================

// ALPHABETS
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

const alphabetLessons = alphabetData.map(([letter, word]) => ({
    picture: `images/${letter.toLowerCase()}.jpeg`,
    video: null,
    word: `${letter} for ${word}`,
    audio: `${letter} for ${word}`,
    question: "Which letter is shown?",
    options: [letter, ...["A", "B", "C", "D", "E"]
        .filter(value => value !== letter).slice(0, 3)]
        .sort(() => Math.random() - 0.5),
    answer: letter
}));

// NUMBERS
const numberWords = [
    "one", "two", "three", "four", "five",
    "six", "seven", "eight", "nine", "ten",
    "eleven", "twelve", "thirteen", "fourteen", "fifteen",
    "sixteen", "seventeen", "eighteen", "nineteen", "twenty"
];

const numberLessons = numberWords.map((word, index) => {
    const number = index + 1;

    const options = [
        number,
        number === 20 ? 18 : number + 1,
        number <= 18 ? number + 2 : number - 2,
        number > 2 ? number - 2 : number + 3
    ];

    return {
        picture: `images/${number}.jpeg`,
        video: null,
        word: String(number),
        audio: word,
        question: "Which number is shown?",
        options: [...new Set(options)].map(String)
            .sort(() => Math.random() - 0.5),
        answer: String(number)
    };
});

// COLOURS
const colourNames = [
    "Blue", "Brown", "Black", "Green", "Orange",
    "Pink", "Purple", "Red", "White", "Yellow"
];

const colourLessons = colourNames.map(colour => ({
    picture: `images/${colour.toLowerCase()}.jpeg`,
    video: `videos/${colour.toLowerCase()}.mp4`,
    word: colour,
    audio: `This is the colour ${colour}.`,
    question: "Which colour is shown?",
    options: [
        colour,
        ...colourNames.filter(value => value !== colour)
            .sort(() => Math.random() - 0.5).slice(0, 3)
    ].sort(() => Math.random() - 0.5),
    answer: colour
}));

// SHAPES - ONLY FOUR
const shapeData = [
    ["Circle", "A circle is round and has no corners."],
    ["Square", "A square has four equal sides."],
    ["Rectangle", "A rectangle has four sides."],
    ["Triangle", "A triangle has three sides."]
];

const shapeLessons = shapeData.map(([shape, description]) => ({
    picture: `images/${shape.toLowerCase()}.jpeg`,
    video: null,
    word: shape,
    description: description,
    audio: shape,
    question: "Which shape is shown?",
    options: ["Circle", "Square", "Rectangle", "Triangle"]
        .sort(() => Math.random() - 0.5),
    answer: shape
}));

// =====================================
// MODULES
// =====================================

const modules = [
    { name: "Alphabets", emoji: "🔤", lessons: alphabetLessons },
    { name: "Numbers", emoji: "🔢", lessons: numberLessons },
    { name: "Colours", emoji: "🎨", lessons: colourLessons },
    { name: "Shapes", emoji: "🔷", lessons: shapeLessons }
];

// =====================================
// APPLICATION VARIABLES
// =====================================

let currentModule = 0;
let currentLesson = 0;
let answeredCorrectly = false;

let completedModules = JSON.parse(
    localStorage.getItem("brightStepsCompleted") || "[]"
).filter(index => Number.isInteger(index) && index >= 0 && index < 4);

let speechToken = 0;

// =====================================
// LOAD MODULES
// =====================================

function loadModules() {
    const grid = document.getElementById("moduleGrid");
    grid.innerHTML = "";

    modules.forEach((module, index) => {
        const card = document.createElement("div");
        card.className = "module-card";

        card.innerHTML = `
            <div class="module-emoji">${module.emoji}</div>
            <h3>${module.name}</h3>
            <p>${module.lessons.length} lessons</p>
            <button onclick="openModule(${index})">
                Start Learning
            </button>
            ${completedModules.includes(index)
                ? "<p>✅ Completed</p>" : ""}
        `;

        grid.appendChild(card);
    });
}

// =====================================
// PAGE NAVIGATION
// =====================================

function showPage(pageId) {
    stopAudio();

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    if (pageId === "progress") {
        updateProgress();
    }
}

// =====================================
// OPEN MODULE
// =====================================

function openModule(index) {
    currentModule = index;
    currentLesson = 0;

    showPage("lesson");
    showLesson();
}

// =====================================
// DISPLAY LESSON
// =====================================

function showLesson() {
    stopAudio();

    const module = modules[currentModule];
    const lesson = module.lessons[currentLesson];

    answeredCorrectly = false;

    document.getElementById("lessonTitle").textContent = module.name;

    document.getElementById("lessonPicture").innerHTML = `
        <img src="${lesson.picture}"
             alt="${lesson.word}"
             onerror="this.alt='Image not found'; this.style.display='none'">
    `;

    document.getElementById("lessonWord").textContent = lesson.word;

    document.getElementById("lessonDescription").textContent =
        lesson.description || "";

    document.getElementById("feedback").textContent = "";
    document.getElementById("nextButton").disabled = true;

    displayVideo(lesson.video);

    document.getElementById("questionText").textContent =
        lesson.question;

    displayOptions(lesson.options);

    // Automatic lesson narration
    playAudio();
}

// =====================================
// DISPLAY VIDEO
// =====================================

function displayVideo(videoPath) {
    const videoArea = document.getElementById("videoArea");
    const videoBox = document.getElementById("videoBox");

    if (videoPath) {
        videoBox.style.display = "block";

        videoArea.innerHTML = `
            <video controls autoplay muted playsinline>
                <source src="${videoPath}" type="video/mp4">
                Your browser does not support video.
            </video>
        `;
    } else {
        videoArea.innerHTML = "";
        videoBox.style.display = "none";
    }
}

// =====================================
// AUDIO
// =====================================

function stopAudio() {
    speechToken++;

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
}

function playAudio() {
    if (!("speechSynthesis" in window)) return;

    const lesson = modules[currentModule].lessons[currentLesson];
    if (!lesson) return;

    window.speechSynthesis.cancel();

    const token = ++speechToken;
    const speech = new SpeechSynthesisUtterance(lesson.audio);

    speech.lang = "en-IN";
    speech.rate = 0.85;
    speech.pitch = 1;
    speech.volume = 1;

    setTimeout(() => {
        if (token === speechToken) {
            window.speechSynthesis.speak(speech);
        }
    }, 150);
}

// =====================================
// QUIZ OPTIONS
// =====================================

function displayOptions(options) {
    const answerArea = document.getElementById("answerOptions");
    answerArea.innerHTML = "";

    options.forEach(option => {
        const button = document.createElement("button");
        button.className = "answer-button";
        button.textContent = option;

        button.onclick = () => checkAnswer(option, button);

        answerArea.appendChild(button);
    });
}

// =====================================
// CHECK ANSWER
// =====================================

function checkAnswer(selected, selectedButton) {
    if (answeredCorrectly) return;

    const lesson = modules[currentModule].lessons[currentLesson];
    const feedback = document.getElementById("feedback");

    if (selected === lesson.answer) {
        answeredCorrectly = true;

        feedback.textContent = "Correct! Well done! 🌟";
        feedback.style.color = "green";

        selectedButton.classList.add("correct");

        document.querySelectorAll(".answer-button").forEach(button => {
            button.disabled = true;
        });

        document.getElementById("nextButton").disabled = false;
    } else {
        feedback.textContent = "Try again! 😊";
        feedback.style.color = "red";
        selectedButton.disabled = true;
    }
}

// =====================================
// NEXT QUESTION
// =====================================

function nextQuestion() {
    if (!answeredCorrectly) return;

    const module = modules[currentModule];

    if (currentLesson < module.lessons.length - 1) {
        currentLesson++;
        showLesson();
    } else {
        if (!completedModules.includes(currentModule)) {
            completedModules.push(currentModule);
        }

        localStorage.setItem(
            "brightStepsCompleted",
            JSON.stringify(completedModules)
        );

        loadModules();
        updateProgress();

        stopAudio();

        alert(`${module.name} completed! Great work! 🎉`);
        showPage("home");
    }
}

// =====================================
// PROGRESS TRACKING
// =====================================

function updateProgress() {
    const total = modules.length;
    const completed = completedModules.length;

    document.getElementById("progressText").textContent =
        `${completed} of ${total} modules completed`;

    document.getElementById("progressBar").max = total;
    document.getElementById("progressBar").value = completed;

    const details = document.getElementById("progressDetails");
    details.innerHTML = "";

    modules.forEach((module, index) => {
        const item = document.createElement("p");

        item.textContent = `${module.name}: ${
            completedModules.includes(index)
                ? "✅ Completed"
                : "📘 Not completed"
        }`;

        details.appendChild(item);
    });
}

// =====================================
// RESET PROGRESS
// =====================================

function resetProgress() {
    stopAudio();

    completedModules = [];

    localStorage.removeItem("brightStepsCompleted");

    loadModules();
    updateProgress();
}

// =====================================
// START APPLICATION
// =====================================

loadModules();
updateProgress();
