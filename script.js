
// =====================================
// BRIGHTSTEPS - COMPLETE APPLICATION
// =====================================


// =====================================
// ALPHABET LESSONS A-Z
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

const alphabetLessons = alphabetData.map((item, index) => {
    const letter = item[0];
    const word = item[1];

    let options;

    if (index === 0) {
        options = ["A", "B", "C"];
    } else if (index === 25) {
        options = ["Z", "Y", "X"];
    } else {
        options = [
            letter,
            alphabetData[index + 1][0],
            alphabetData[index - 1][0]
        ];
    }

    return {
        picture: `images/${letter.toLowerCase()}.jpeg`,
        word: `${letter} for ${word}`,
        description: `${word} starts with ${letter}.`,
        audio: `${letter} for ${word}`,
        question: `Which letter does ${word} start with?`,
        options: options,
        answer: letter,
        video: null
    };
});


// =====================================
// NUMBER LESSONS 1-20
// =====================================

const numberWords = [
    "One", "Two", "Three", "Four", "Five",
    "Six", "Seven", "Eight", "Nine", "Ten",
    "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen",
    "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"
];

const numberLessons = numberWords.map((word, index) => {
    const number = index + 1;

    let options;

    if (number === 1) {
        options = ["1", "2", "3"];
    } else if (number === 20) {
        options = ["20", "19", "18"];
    } else {
        options = [
            String(number),
            String(number + 1),
            String(number - 1)
        ];
    }

    return {
        picture: `images/${number}.jpeg`,
        word: `Number ${number}`,
        description: `This is ${word.toLowerCase()}.`,
        audio: word,
        question: "What number is this?",
        options: options,
        answer: String(number),
        video: null
    };
});


// =====================================
// COLOUR LESSONS
// =====================================

const colourLessons = [
    {
        picture: "images/blue.jpeg",
        video: "videos/blue.mp4",
        word: "Blue",
        description: "This is the colour blue.",
        audio: "This is the colour blue.",
        question: "What colour is shown?",
        options: ["Blue", "Red", "Green"],
        answer: "Blue"
    },
    {
        picture: "images/brown.jpeg",
        video: "videos/brown.mp4",
        word: "Brown",
        description: "This is the colour brown.",
        audio: "This is the colour brown.",
        question: "What colour is shown?",
        options: ["Pink", "Brown", "Yellow"],
        answer: "Brown"
    },
    {
        picture: "images/black.jpeg",
        video: "videos/black.mp4",
        word: "Black",
        description: "This is the colour black.",
        audio: "This is the colour black.",
        question: "What colour is shown?",
        options: ["Black", "Orange", "White"],
        answer: "Black"
    },
    {
        picture: "images/green.jpeg",
        video: "videos/green.mp4",
        word: "Green",
        description: "This is the colour green.",
        audio: "This is the colour green.",
        question: "What colour is shown?",
        options: ["Purple", "Green", "Red"],
        answer: "Green"
    },
    {
        picture: "images/orange.jpeg",
        video: "videos/orange.mp4",
        word: "Orange",
        description: "This is the colour orange.",
        audio: "This is the colour orange.",
        question: "What colour is shown?",
        options: ["Orange", "Blue", "Brown"],
        answer: "Orange"
    },
    {
        picture: "images/pink.jpeg",
        video: "videos/pink.mp4",
        word: "Pink",
        description: "This is the colour pink.",
        audio: "This is the colour pink.",
        question: "What colour is shown?",
        options: ["Yellow", "Pink", "Green"],
        answer: "Pink"
    },
    {
        picture: "images/purple.jpeg",
        video: "videos/purple.mp4",
        word: "Purple",
        description: "This is the colour purple.",
        audio: "This is the colour purple.",
        question: "What colour is shown?",
        options: ["Purple", "White", "Blue"],
        answer: "Purple"
    },
    {
        picture: "images/red.jpeg",
        video: "videos/red.mp4",
        word: "Red",
        description: "This is the colour red.",
        audio: "This is the colour red.",
        question: "What colour is shown?",
        options: ["Green", "Red", "Pink"],
        answer: "Red"
    },
    {
        picture: "images/white.jpeg",
        video: "videos/white.mp4",
        word: "White",
        description: "This is the colour white.",
        audio: "This is the colour white.",
        question: "What colour is shown?",
        options: ["Brown", "White", "Orange"],
        answer: "White"
    },
    {
        picture: "images/yellow.jpeg",
        video: "videos/yellow.mp4",
        word: "Yellow",
        description: "This is the colour yellow.",
        audio: "This is the colour yellow.",
        question: "What colour is shown?",
        options: ["Yellow", "Purple", "Black"],
        answer: "Yellow"
    }
];


// =====================================
// SHAPE LESSONS
// =====================================

const shapeData = [
    ["Circle", "A circle has no corners."],
    ["Square", "A square has four equal sides."],
    ["Triangle", "A triangle has three sides."],
    ["Rectangle", "A rectangle has four sides."],
    ["Oval", "An oval is a rounded shape."],
    ["Star", "A star has points."],
    ["Heart", "This is a heart shape."],
    ["Diamond", "A diamond has four sides."],
    ["Pentagon", "A pentagon has five sides."],
    ["Hexagon", "A hexagon has six sides."]
];

const shapeLessons = shapeData.map((item, index) => {
    const shape = item[0];

    let options;

    if (index === 0) {
        options = ["Circle", "Square", "Triangle"];
    } else if (index === shapeData.length - 1) {
        options = ["Star", "Pentagon", "Hexagon"];
    } else {
        options = [
            shape,
            shapeData[(index + 1) % shapeData.length][0],
            shapeData[(index + 2) % shapeData.length][0]
        ];
    }

    return {
        picture: `images/${shape.toLowerCase()}.jpeg`,
        video: null,
        word: shape,
        description: item[1],
        audio: shape,
        question: "Which shape is shown?",
        options: options,
        answer: shape
    };
});


// =====================================
// ALL FOUR MODULES
// =====================================

const modules = [
    {
        name: "Alphabets",
        emoji: "🔤",
        lessons: alphabetLessons
    },
    {
        name: "Numbers",
        emoji: "🔢",
        lessons: numberLessons
    },
    {
        name: "Colours",
        emoji: "🎨",
        lessons: colourLessons
    },
    {
        name: "Shapes",
        emoji: "🔷",
        lessons: shapeLessons
    }
];


// =====================================
// APPLICATION STATE
// =====================================

let currentModule = 0;
let currentLesson = 0;
let answeredCorrectly = false;

let currentAudioText = "";
let speechToken = 0;

let completedModules = JSON.parse(
    localStorage.getItem("completedModules") || "[]"
);

// Remove invalid old progress entries
completedModules = completedModules.filter(
    index => Number.isInteger(index) &&
    index >= 0 &&
    index < modules.length
);


// =====================================
// HOME PAGE
// =====================================

function loadModules() {
    const grid = document.getElementById("moduleGrid");

    if (!grid) return;

    grid.innerHTML = "";

    modules.forEach((module, index) => {
        const card = document.createElement("div");
        card.className = "module-card";

        const isCompleted = completedModules.includes(index);

        card.innerHTML = `
            <div class="module-emoji">${module.emoji}</div>
            <h3>${module.name}</h3>
            <p class="module-status">
                ${isCompleted ? "✅ Completed" : "Start Learning"}
            </p>
        `;

        card.addEventListener("click", () => openModule(index));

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

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    if (pageId === "home") {
        loadModules();
    }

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
    const module = modules[currentModule];
    const lesson = module.lessons[currentLesson];

    if (!lesson) return;

    answeredCorrectly = false;

    stopAudio();

    document.getElementById("lessonTitle").textContent =
        module.name + " - Lesson " + (currentLesson + 1);

    const pictureArea = document.getElementById("lessonPicture");

    pictureArea.innerHTML = "";

    const img = document.createElement("img");

    img.src = lesson.picture;
    img.alt = lesson.word;
    img.className = "lesson-image";

    img.onerror = function() {
        pictureArea.textContent =
            "Image could not be loaded: " + lesson.picture;
    };

    pictureArea.appendChild(img);

    document.getElementById("lessonWord").textContent =
        lesson.word;

    // Keep description hidden as in your HTML
    document.getElementById("lessonDescription").textContent =
        lesson.description;

    document.getElementById("questionText").textContent =
        lesson.question;

    document.getElementById("feedback").textContent = "";
    document.getElementById("feedback").className = "";

    const nextButton = document.getElementById("nextButton");

    nextButton.disabled = true;

    nextButton.textContent =
        currentLesson === module.lessons.length - 1
            ? "Finish Module"
            : "Next Question →";

    displayOptions(lesson);

    displayVideo(lesson.video);

    // Automatically start the lesson audio
    currentAudioText = lesson.audio;

    playAudio();
}


// =====================================
// QUIZ OPTIONS
// =====================================

function displayOptions(lesson) {
    const area = document.getElementById("answerOptions");

    area.innerHTML = "";

    lesson.options.forEach(option => {
        const button = document.createElement("button");

        button.className = "answer-button";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(option, button);
        });

        area.appendChild(button);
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
        feedback.textContent = "🎉 Excellent! Correct answer!";
        feedback.className = "correct";

        answeredCorrectly = true;

        document.querySelectorAll(".answer-button").forEach(button => {
            button.disabled = true;
        });

        selectedButton.textContent += " ✓";

        document.getElementById("nextButton").disabled = false;

    } else {
        feedback.textContent = "Good try! Please try again.";
        feedback.className = "try-again";
    }
}


// =====================================
// NEXT LESSON
// =====================================

function nextQuestion() {
    if (!answeredCorrectly) return;

    stopAudio();

    const module = modules[currentModule];

    if (currentLesson < module.lessons.length - 1) {
        currentLesson++;
        showLesson();

    } else {
        if (!completedModules.includes(currentModule)) {
            completedModules.push(currentModule);
        }

        localStorage.setItem(
            "completedModules",
            JSON.stringify(completedModules)
        );

        showPage("progress");
    }
}


// =====================================
// AUDIO PLAYBACK - FIXED
// =====================================

function stopAudio() {
    speechToken++;

    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
}

function playAudio() {
    if (!("speechSynthesis" in window)) {
        return;
    }

    const lesson = modules[currentModule].lessons[currentLesson];

    if (!lesson) return;

    currentAudioText = lesson.audio;

    // Stop any previous audio
    window.speechSynthesis.cancel();

    const thisToken = ++speechToken;

    const speech = new SpeechSynthesisUtterance(currentAudioText);

    speech.lang = "en-IN";
    speech.rate = 0.85;
    speech.pitch = 1;
    speech.volume = 1;

    speech.onerror = function(event) {
        console.log("Speech error:", event.error);
    };

    // Start fresh speech after cancellation
    setTimeout(function() {
        if (thisToken !== speechToken) return;

        window.speechSynthesis.speak(speech);

    }, 150);
}


// =====================================
// VIDEO PLAYBACK
// =====================================

function displayVideo(videoPath) {
    const area = document.getElementById("videoArea");

    area.innerHTML = "";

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
    video.className = "lesson-video";

    video.addEventListener("error", function() {
        const message = document.createElement("p");

        message.textContent =
            "The sign-language video could not be loaded.";

        message.className = "video-message";

        area.appendChild(message);
    });

    area.appendChild(video);

    video.play().catch(function(error) {
        console.log("Video autoplay may be blocked:", error);
    });
}


// =====================================
// PROGRESS TRACKING
// =====================================

function updateProgress() {
    const total = modules.length;

    const completed = completedModules.filter(
        index => index >= 0 && index < total
    ).length;

    const progressText = document.getElementById("progressText");
    const progressBar = document.getElementById("progressBar");
    const details = document.getElementById("progressDetails");

    if (progressText) {
        progressText.textContent =
            completed + " of " + total + " modules completed";
    }

    if (progressBar) {
        progressBar.max = total;
        progressBar.value = completed;
    }

    if (details) {
        details.innerHTML = "";

        modules.forEach((module, index) => {
            const item = document.createElement("div");

            item.className = "progress-item";

            const status = completedModules.includes(index)
                ? "✅ Completed"
                : "⏳ Not completed";

            item.textContent = module.name + " - " + status;

            details.appendChild(item);
        });
    }
}


// =====================================
// INITIALISE BRIGHTSTEPS
// =====================================

loadModules();
updateProgress();


// =====================================
// MAKE FUNCTIONS AVAILABLE TO HTML
// =====================================

window.showPage = showPage;
window.openModule = openModule;
window.nextQuestion = nextQuestion;
window.playAudio = playAudio;
window.updateProgress = updateProgress;
