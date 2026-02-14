(async function checkForUpdates() {
    const currentVersion = "1.0";
    const versionUrl = "https://raw.githubusercontent.com/ivysone/Will-you-be-my-Valentine-/main/version.json";

    try {
        const response = await fetch(versionUrl);
        if (!response.ok) {
            console.warn("Could not fetch version information.");
            return;
        }
        const data = await response.json();
        const latestVersion = data.version;
        const updateMessage = data.updateMessage;

        if (currentVersion !== latestVersion) {
            alert(updateMessage);
        } else {
            console.log("You are using the latest version.");
        }
    } catch (error) {
        console.error("Error checking for updates:", error);
    }
})();

const messages = [
    "baby.....?",
    "but who will be my duo??",
    "what about me?",
    "*dobby noises*",
    "HOW HAVE YOU MADE IT THIS FAR!!!",
    "only jod will save me now...",
    "gangnam stlye's sadly away",
    "i love you payton. oh my JOD PLEASEEEEE",
    "okay baby one more chance",
    "MY LITTLE ANGEL CAKE PLEASE SAY YES!!"
];

let yesSize = 150;
let noClickCount = 0;

function handleNoClick() {
    const yesButton = document.querySelector('.yes-button');
    const noButton = document.querySelector('.no-button');

    if (noClickCount < messages.length) {
        noButton.textContent = messages[noClickCount];
        noClickCount++;
    }

    if (noClickCount < messages.length) {
        yesSize += 80;
        yesButton.style.width = yesSize + 'px';
        yesButton.style.height = yesSize + 'px';
    }

    if (noClickCount >= messages.length) {
        noButton.style.display = 'none';
        setTimeout(() => {
            yesButton.style.position = 'fixed';
            yesButton.style.top = '0';
            yesButton.style.left = '0';
            yesButton.style.width = '100vw';
            yesButton.style.height = '100vh';
            yesButton.style.transform = 'none';
            yesButton.style.backgroundImage = "url('yes_button.png')";
            yesButton.style.backgroundSize = 'cover';
            yesButton.style.backgroundRepeat = 'no-repeat';
            yesButton.style.backgroundColor = 'transparent';
            yesButton.style.border = 'none';
            yesButton.style.zIndex = '999999';
            yesButton.style.cursor = 'pointer';
        }, 300);
    }
}

function handleYesClick() {
    window.location.href = "yes_page.html";
}

document.addEventListener("DOMContentLoaded", () => {
    const lastWord = document.querySelector(".subtitle-word-last");
    const overlay = document.querySelector(".spotlight-overlay");
    const pdfBackground = document.querySelector(".pdf-background");

    if (!lastWord || !overlay) return;

    const updateSpotlightPosition = () => {
        const rect = lastWord.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        document.documentElement.style.setProperty("--spot-x", `${centerX}px`);
        document.documentElement.style.setProperty("--spot-y", `${centerY}px`);
    };

    lastWord.addEventListener("mouseenter", () => {
        updateSpotlightPosition();
        overlay.classList.add("visible");
    });

    lastWord.addEventListener("mouseleave", () => {
        overlay.classList.remove("visible");
    });

    if (pdfBackground) {
        const triggerPdfBackground = (durationMs) => {
            const duration = durationMs || 5000 + Math.random() * 4000;
            pdfBackground.classList.add("visible");
            setTimeout(() => {
                pdfBackground.classList.remove("visible");
            }, duration);
        };

        setTimeout(() => triggerPdfBackground(6000), 1200);

        setInterval(() => {
            if (pdfBackground.classList.contains("visible")) return;
            if (Math.random() < 0.6) triggerPdfBackground();
        }, 8000);
    }
});