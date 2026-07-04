const screens = document.querySelectorAll(".screen");
const giftCards = document.querySelectorAll(".gift-card");

const openedGifts = {
    memories: false,
    letter: false,
    surprise: false
};

const loadingMessages = [
    { progress: 8, title: "Initializing", text: "Waking up the Birthday Quest..." },
    { progress: 24, title: "Initializing", text: "Finding Birthday Girl..." },
    { progress: 42, title: "Initializing", text: "Loading Memories..." },
    { progress: 60, title: "Initializing", text: "Wrapping Presents..." },
    { progress: 78, title: "Initializing", text: "Preparing Gifts..." },
    { progress: 93, title: "Identity Found", text: "Almost there..." },
    { progress: 100, title: "Niraa 💙", text: "Identity Found" }
];

const randomBirthdayWishes = [
    "Small hint: the best quests are opened slowly.",
    "Every gift you open lights up this little universe.",
    "A blue sparkle just approved this birthday mission.",
    "Some memories are too good to leave unopened."
];

const konamiCode = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a"
];

let loadingStarted = false;
let titleClickCount = 0;
let konamiStep = 0;
let sparkleTimer;

// Shows one screen and lets CSS handle the smooth transition.
function showScreen(id) {
    screens.forEach((screen) => {
        const isActive = screen.id === id;
        screen.classList.toggle("active", isActive);
        screen.setAttribute("aria-hidden", String(!isActive));

        if ("inert" in screen) {
            screen.inert = !isActive;
        }
    });

    if (id === "gifts") {
        showRandomWish();
    }

    if (id === "letter") {
        startLetterAnimation();
    }

    if (id === "finale") {
        startFinale();
    }
}

// Updates the checkmarks, card labels, and the progress bar on the Gifts screen.
function updateGiftProgress() {
    const openedCount = Object.values(openedGifts).filter(Boolean).length;
    const progressText = document.getElementById("giftProgressText");
    const progressBar = document.getElementById("giftProgressBar");

    progressText.textContent = `${openedCount} / 3 Gifts Opened`;
    progressBar.style.width = `${(openedCount / 3) * 100}%`;

    giftCards.forEach((card) => {
        const giftName = card.dataset.gift;
        const isOpened = openedGifts[giftName];
        const status = card.querySelector(".gift-status");

        card.classList.toggle("opened", isOpened);
        status.textContent = isOpened ? "Opened ✓" : "Tap to open";
    });
}

function openGift(giftName, screenId) {
    openedGifts[giftName] = true;
    updateGiftProgress();
    showScreen(screenId);
}

function showRandomWish() {
    const wish = randomBirthdayWishes[Math.floor(Math.random() * randomBirthdayWishes.length)];
    document.getElementById("randomWish").textContent = wish;
}

function startLoadingScene() {
    if (loadingStarted) {
        return;
    }

    loadingStarted = true;
    showScreen("loading");

    let progressAmount = 0;
    let dotCount = 1;
    let messageIndex = 0;

    const progressBar = document.getElementById("progress");
    const percentText = document.getElementById("percent");
    const loadingText = document.getElementById("loadingText");
    const loadingTitle = document.getElementById("loadingTitle");

    const titleTimer = setInterval(() => {
        const currentTitle = loadingMessages[Math.min(messageIndex, loadingMessages.length - 1)].title;
        const shouldUseDots = currentTitle === "Initializing";
        loadingTitle.textContent = shouldUseDots
            ? currentTitle + ".".repeat(dotCount)
            : currentTitle;
        dotCount = dotCount === 3 ? 1 : dotCount + 1;
    }, 430);

    const progressTimer = setInterval(() => {
        progressAmount += 1;
        progressBar.style.width = progressAmount + "%";
        percentText.textContent = progressAmount + "%";

        const nextMessage = loadingMessages[messageIndex];
        if (nextMessage && progressAmount >= nextMessage.progress) {
            loadingText.textContent = nextMessage.text;
            loadingTitle.textContent = nextMessage.title;
            messageIndex += 1;
        }

        if (progressAmount >= 100) {
            clearInterval(progressTimer);
            clearInterval(titleTimer);
            loadingTitle.textContent = "Niraa 💙";
            loadingText.textContent = "Identity Found";

            setTimeout(() => showScreen("birthday"), 1450);
        }
    }, 62);
}

function startLetterAnimation() {
    const letterBox = document.querySelector(".letter-box");

    // Restart the paragraph animation every time the letter is opened.
    letterBox.classList.remove("letter-started");
    setTimeout(() => {
        letterBox.classList.add("letter-started");
    }, 80);
}

function startFinale() {
    createConfetti();
    createSparkleBurst(window.innerWidth / 2, window.innerHeight / 2);
}

function createConfetti() {
    const layer = document.getElementById("confettiLayer");
    const colors = ["#60a5fa", "#bfdbfe", "#38bdf8", "#ffffff", "#2563eb"];

    layer.innerHTML = "";

    for (let i = 0; i < 70; i += 1) {
        const piece = document.createElement("span");
        const startLeft = Math.random() * 100;
        const fallX = (Math.random() * 240 - 120) + "px";

        piece.className = "confetti-piece";
        piece.style.left = startLeft + "vw";
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDelay = Math.random() * .8 + "s";
        piece.style.setProperty("--fall-x", fallX);
        layer.appendChild(piece);
    }

    setTimeout(() => {
        layer.innerHTML = "";
    }, 4800);
}

function openSecret(title, message) {
    document.getElementById("secretTitle").textContent = title;
    document.getElementById("secretMessage").textContent = message;
    document.getElementById("secretPanel").hidden = false;
    document.getElementById("secretClose").focus();
}

function closeSecret() {
    document.getElementById("secretPanel").hidden = true;
}

function createSparkleBurst(x, y) {
    for (let i = 0; i < 9; i += 1) {
        const sparkle = document.createElement("span");

        sparkle.className = "spark-pop";
        sparkle.textContent = "✦";
        sparkle.style.left = x + (Math.random() * 90 - 45) + "px";
        sparkle.style.top = y + (Math.random() * 70 - 35) + "px";
        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1000);
    }
}

function handleTitleSecret(event) {
    titleClickCount += 1;
    createSparkleBurst(event.clientX || window.innerWidth / 2, event.clientY || window.innerHeight / 2);

    if (titleClickCount === 7) {
        titleClickCount = 0;
        document.getElementById("homeHint").textContent = "Secret unlocked: this quest was made with extra care for Niraa.";
        openSecret("Birthday Quest Secret", "You found the hidden title message. Niraa gets the premium route today 💙");
    }
}

function handleKeyboardSecrets(event) {
    const key = event.key;

    if (key.toLowerCase() === "k") {
        openSecret("Developer Note", "Krishna built this little quest to feel personal, playful, and a bit magical.");
    }

    const expectedKey = konamiCode[konamiStep];
    const matches = key === expectedKey || key.toLowerCase() === expectedKey;
    konamiStep = matches ? konamiStep + 1 : 0;

    if (konamiStep === konamiCode.length) {
        konamiStep = 0;
        document.body.classList.toggle("secret-mode");
        openSecret("Secret Birthday Mode", "The hidden blue glow is now unlocked. Happy Birthday mode: enhanced.");
    }
}

function startFloatingSparkles() {
    sparkleTimer = setInterval(() => {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        createSparkleBurst(x, y);
    }, 9000);
}

document.getElementById("startBtn").addEventListener("click", startLoadingScene);
document.getElementById("giftBtn").addEventListener("click", () => showScreen("gifts"));

document.getElementById("memoryCard").addEventListener("click", () => {
    openGift("memories", "gallery");
});

document.getElementById("letterCard").addEventListener("click", () => {
    openGift("letter", "letter");
});

document.getElementById("surpriseCard").addEventListener("click", () => {
    openGift("surprise", "finale");
});

document.getElementById("finalBtn").addEventListener("click", () => {
    openGift("surprise", "finale");
});

document.getElementById("backToGiftsFromGallery").addEventListener("click", () => {
    showScreen("gifts");
});

document.getElementById("backToGiftsFromLetter").addEventListener("click", () => {
    showScreen("gifts");
});

document.getElementById("restartBtn").addEventListener("click", () => {
    showScreen("gifts");
});

document.getElementById("questTitle").addEventListener("click", handleTitleSecret);
document.getElementById("questTitle").addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        handleTitleSecret(event);
    }
});

document.getElementById("secretClose").addEventListener("click", closeSecret);
document.getElementById("secretPanel").addEventListener("click", (event) => {
    if (event.target.id === "secretPanel") {
        closeSecret();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        closeSecret();
    }

    handleKeyboardSecrets(event);
});

showScreen("home");
updateGiftProgress();
startFloatingSparkles();
