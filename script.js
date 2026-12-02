
/* =========================================
   BRIGHTSTEPS - COMPLETE SCRIPT
========================================= */

/* ---------- AUDIO SETTINGS ---------- */

let currentAudioText = "";
let currentUtterance = null;

function playAudio(text) {
    if (!text || !("speechSynthesis" in window)) {
        return;
    }

    currentAudioText = text;

    // Stop previous speech before starting new speech
    window.speechSynthesis.cancel();

    currentUtterance = new SpeechSynthesisUtterance(text);
    currentUtterance.lang = "en-IN";
    currentUtterance.rate = 0.85;
    currentUtterance.pitch = 1;
    currentUtterance.volume = 1;

    currentUtterance.onerror = function(event) {
        console.log("Audio error:", event.error);
    };

    // Small delay helps speech restart reliably
    setTimeout(function() {
        if (currentAudioText === text) {
            window.speechSynthesis.speak(currentUtterance);
        }
    }, 150);
}

function replayAudio() {
    if (currentAudioText) {
        playAudio(currentAudioText);
    }
}

/* ---------- ALPHABET DATA ---------- */

const alphabetWords = [
    "Apple", "Ball", "Cat", "Dog", "Elephant",
    "Fan", "Grapes", "House", "Ice", "Jug",
    "Kite", "Lion", "Moon", "Nest", "Owl",
    "Pen", "Queen", "Rose", "Sun", "Tap",
    "Umbrella", "Van", "Watch", "X-ray", "Yak", "Zip"
];

const alphabetLessons = alphabetWords.map((word, index) => {
    const letter = String.fromCharCode(65 + index);

    return {
        title: letter,
        word: letter + " for " + word,
        image: "images/" + letter.toLowerCase() + ".jpeg",
        audio: letter + " for " + word,
        video: null,
        question: "Which letter does " + word + " start with?",
        options: shuffleOptions([
            letter,
            String.fromCharCode(65 + ((index + 1) % 26)),
            String.fromCharCode(65 + ((index + 2) % 26))
        ]),
        answer: letter
    };
});

/* ---------- NUMBER DATA ---------- */

const numberWords = [
    "One", "Two", "Three", "Four", "Five",
    "Six", "Seven", "Eight", "Nine", "Ten",
    "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
    "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"
];

const numberLessons = numberWords.map((word, index) => {
    const number = index + 1;

    return {
        title: "Number " + number,
        word: number + " - " + word,
        image: "images/" + number + ".jpeg",
        audio: word,
        video: null,
        question: "Which number is " + word + "?",
        options: shuffleOptions([
            String(number),
            String(number === 20 ? 18 : number + 1),
            String(number <= 2 ? number + 2 : number - 2)
        ]),
        answer: String(number)
    };
});

/* ---------- COLOUR DATA ---------- */

const colourNames = [
    "Blue", "Brown", "Black", "Green", "Orange",
    "Pink", "Purple", "Red", "White", "Yellow"
];

const colourLessons = colourNames.map((colour, index) => ({
    title: colour,
    word: "This is the colour " + colour + ".",
    image: "images/" + colour.toLowerCase() + ".jpeg",
    audio: "This is the colour " + colour + ".",
    video: "videos/" + colour.toLowerCase() + ".mp4",
    question: "Which colour is this?",
    options: shuffleOptions([
        colour,
        colourNames[(index + 1) % colourNames.length],
        colourNames[(index + 2) % colourNames.length]
    ]),
    answer: colour
}));

/* ---------- MODULES ---------- */

const modules = [
    {
        name: "Alphabets",
        description: "Learn letters from A to Z",
        icon: "🔤",
        lessons: alphabetLessons
    },
    {
        name: "Numbers",
        description: "Learn numbers from 1 to 20",
        icon: "🔢",
        lessons: numberLessons
    },
    {
        name: "Colours",
        description: "Learn 10 different colours",
        icon: "🎨",
        lessons: colourLessons
    }
];

/* ---------- GLOBAL VARIABLES ---------- */

let currentModuleIndex = 0;
let currentLessonIndex = 0;
let currentQuestionAnswered = false;

let completedModules = JSON.parse(
    localStorage.getItem("completedModules") || "[]"
);

// Keep only the three current module indexes
completedModules = completedModules.filter(
    index => index >= 0 && index < modules.length
);

/* ---------- HELPER FUNCTION ---------- */

function shuffleOptions(options) {
    return [...options].sort(() => Math.random() - 0.5);
}

/* ---------- ELEMENT REFERENCES ---------- */

const moduleGrid = document.getElementById("moduleGrid");
const lessonTitle = document.getElementById("lessonTitle");
const lessonPicture = document.getElementById("lessonPicture");
const lessonWord = document.getElementById("lessonWord");
const lessonDescription = document.getElementById("lessonDescription");
const questionText = document.getElementById("questionText");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");
const answerOptions = document.getElementById("answerOptions");
const videoArea = document.getElementById("videoArea");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const progressDetails = document.getElementById("progressDetails");

/* ---------- AUDIO BUTTON ---------- */

function createReplayButton() {
    let replayButton = document.getElementById("replayAudio");

    if (!replayButton && lessonWord) {
        replayButton = document.createElement("button");
        replayButton.id = "replayAudio";
        replayButton.type = "button";
        replayButton.textContent = "🔊 Replay Audio";
        replayButton.className = "replay-audio-button";

        lessonWord.insertAdjacentElement("afterend", replayButton);
    }

    if (replayButton) {
        replayButton.onclick = function() {
            replayAudio();
        };
    }
}

/* ---------- MODULE DISPLAY ---------- */

function showModules() {
    if (!moduleGrid) return;

    moduleGrid.innerHTML = "";

    modules.forEach((module, index) => {
        const card = document.createElement("div");
        card.className = "module-card";

        const status = completedModules.includes(index)
            ? "Completed ✓"
            : "Start Learning";

        card.innerHTML = `
            <div class="module-icon">${module.icon}</div>
            <h3>${module.name}</h3>
            <p>${module.description}</p>
            <button type="button">${status}</button>
        `;

        card.addEventListener("click", function() {
            openModule(index);
        });

        moduleGrid.appendChild(card);
    });

    updateProgress();
}

/* ---------- OPEN MODULE ---------- */

function openModule(index) {
    currentModuleIndex = index;
    currentLessonIndex = 0;

    const lessonArea = document.getElementById("lessonArea");

    if (lessonArea) {
        lessonArea.style.display = "block";
    }

    if (moduleGrid) {
        moduleGrid.style.display = "none";
    }

    showLesson();
}

/* ---------- DISPLAY LESSON ---------- */

function showLesson() {
    const module = modules[currentModuleIndex];
    const lesson = module.lessons[currentLessonIndex];

    if (!lesson) return;

    currentQuestionAnswered = false;

    if (lessonTitle) {
        lessonTitle.textContent = lesson.title;
    }

    if (lessonPicture) {
        lessonPicture.src = lesson.image;
        lessonPicture.alt = lesson.title;
        lessonPicture.onerror = function() {
            console.log("Image not found:", lesson.image);
        };
    }

    if (lessonWord) {
        lessonWord.textContent = lesson.word;
    }

    if (lessonDescription) {
        lessonDescription.textContent = "";
    }

    if (feedback) {
        feedback.textContent = "";
    }

    if (nextButton) {
        nextButton.style.display = "none";
    }

    createReplayButton();

    displayVideo(lesson.video);

    if (questionText) {
        questionText.textContent = lesson.question;
    }

    displayOptions(lesson);

    // Speak the lesson automatically
    playAudio(lesson.audio);
}

/* ---------- VIDEO DISPLAY ---------- */

function displayVideo(videoPath) {
    if (!videoArea) return;

    videoArea.innerHTML = "";

    if (!videoPath) {
        return;
    }

    const video = document.createElement("video");

    video.src = videoPath;
    video.controls = true;
    video.autoplay = true;
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";

    video.style.width = "100%";
    video.style.maxWidth = "500px";
    video.style.borderRadius = "12px";

    videoArea.appendChild(video);

    video.addEventListener("error", function() {
        videoArea.innerHTML =
            "<p>Sign-language video could not be loaded.</p>";
    });

    video.play().catch(function(error) {
        console.log("Video autoplay may be blocked:", error);
    });
}

/* ---------- QUIZ OPTIONS ---------- */

function displayOptions(lesson) {
    if (!answerOptions) return;

    answerOptions.innerHTML = "";

    lesson.options.forEach(option => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "answer-option";
        button.textContent = option;

        button.addEventListener("click", function() {
            checkAnswer(option, lesson.answer);
        });

        answerOptions.appendChild(button);
    });
}

/* ---------- CHECK ANSWER ---------- */

function checkAnswer(selected, correct) {
    if (currentQuestionAnswered) return;

    currentQuestionAnswered = true;

    const buttons = answerOptions
        ? answerOptions.querySelectorAll("button")
        : [];

    buttons.forEach(button => {
        button.disabled = true;

        if (button.textContent === correct) {
            button.classList.add("correct-answer");
        } else if (button.textContent === selected) {
            button.classList.add("wrong-answer");
        }
    });

    if (feedback) {
        if (selected === correct) {
            feedback.textContent = "Correct! Well done! ⭐";
        } else {
            feedback.textContent = "Good try! The correct answer is " + correct + ".";
        }
    }

    if (nextButton) {
        nextButton.style.display = "inline-block";
    }
}

/* ---------- NEXT LESSON ---------- */

function nextLesson() {
    const module = modules[currentModuleIndex];

    if (currentLessonIndex < module.lessons.length - 1) {
        currentLessonIndex++;
        showLesson();
    } else {
        completeModule();
    }
}

/* ---------- COMPLETE MODULE ---------- */

function completeModule() {
    if (!completedModules.includes(currentModuleIndex)) {
        completedModules.push(currentModuleIndex);
    }

    localStorage.setItem(
        "completedModules",
        JSON.stringify(completedModules)
    );

    if (feedback) {
        feedback.textContent = "Module completed! Great work! ⭐";
    }

    if (nextButton) {
        nextButton.style.display = "none";
    }

    updateProgress();

    const lessonArea = document.getElementById("lessonArea");

    if (lessonArea) {
        const homeButton = document.createElement("button");
        homeButton.textContent = "Back to Home";
        homeButton.type = "button";
        homeButton.className = "home-button";
        homeButton.onclick = backToHome;

        lessonArea.appendChild(homeButton);
    }
}

/* ---------- BACK TO HOME ---------- */

function backToHome() {
    window.speechSynthesis.cancel();

    const lessonArea = document.getElementById("lessonArea");

    if (lessonArea) {
        lessonArea.style.display = "none";
    }

    if (moduleGrid) {
        moduleGrid.style.display = "grid";
    }

    showModules();
}

/* ---------- PROGRESS ---------- */

function updateProgress() {
    const total = modules.length;
    const completed = completedModules.length;

    const percentage = Math.round((completed / total) * 100);

    if (progressText) {
        progressText.textContent = percentage + "% Completed";
    }

    if (progressBar) {
        progressBar.style.width = percentage + "%";
    }

    if (progressDetails) {
        progressDetails.textContent =
            completed + " of " + total + " modules completed";
    }
}

/* ---------- NEXT BUTTON ---------- */

if (nextButton) {
    nextButton.addEventListener("click", nextLesson);
}

/* ---------- INITIALIZE ---------- */

document.addEventListener("DOMContentLoaded", function() {
    showModules();

    const lessonArea = document.getElementById("lessonArea");

    if (lessonArea) {
        lessonArea.style.display = "none";
    }
});

/* Make functions available to HTML buttons */

window.openModule = openModule;
window.showLesson = showLesson;
window.nextLesson = nextLesson;
window.backToHome = backToHome;
window.playAudio = playAudio;
window.replayAudio = replayAudio;
