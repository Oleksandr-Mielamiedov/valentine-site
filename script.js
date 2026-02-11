// =============================
// VALENTINE SCRIPT (FULL + CONFETTI FIREWORKS)
// =============================

// ===== Elements =====
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const envelope = document.getElementById("envelope");

const successScreen = document.getElementById("successScreen");
const againBtn = document.getElementById("againBtn");
const luckyName = document.getElementById("luckyName");

if (!yesBtn || !noBtn) {
    console.error("Missing #yesBtn or #noBtn in HTML.");
}

// ===== Personalisation (optional) =====
if (luckyName) luckyName.textContent = "Diana";

// ===== NO button phrases =====
const messages = [
    "Are you sure? 😳",
    "Really sure? 🥺",
    "Think again! 💔",
    "Please? 🫣",
    "Don't break my heart 😭",
    "Last chance! 💘"
];

let noClickCount = 0;
let yesScale = 1;

// ===== Move NO farther (full screen) =====
function moveNoButton() {
    if (!noBtn) return;

    const padding = 20;
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const x = padding + Math.random() * Math.max(0, maxX);
    const y = padding + Math.random() * Math.max(0, maxY);

    noBtn.style.position = "fixed";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noBtn.style.transform = "none";
    noBtn.style.zIndex = "9998";
}

// ===== Handle NO interactions =====
function handleNo() {
    if (!noBtn || !yesBtn) return;

    moveNoButton();

    if (noClickCount < messages.length) {
        noBtn.textContent = messages[noClickCount];
    } else {
        noBtn.textContent = "Okay okay I give up 😅";
    }

    yesScale += 0.12;
    yesBtn.style.transform = `scale(${yesScale})`;

    noClickCount++;
}

// ===== Bind NO events =====
if (noBtn) {
    noBtn.addEventListener(
        "touchstart",
        (e) => {
            e.preventDefault();
            handleNo();
        },
        { passive: false }
    );

    noBtn.addEventListener("mouseenter", handleNo);
    noBtn.addEventListener("click", (e) => {
        e.preventDefault();
        handleNo();
    });
}

// ===== Floating background emojis (continuous) =====
const emojis = ["💗", "💖", "💘", "✨", "⭐️", "🌸", "🫶", "💞"];

function spawnFloaty() {
    const el = document.createElement("span");
    el.className = "floaty";
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    const size = 16 + Math.random() * 22;
    el.style.fontSize = `${size}px`;

    const x = Math.random() * window.innerWidth;
    el.style.left = `${x}px`;
    el.style.top = `${window.innerHeight + 30}px`;

    const duration = 2600 + Math.random() * 2200;
    el.style.animationDuration = `${duration}ms`;

    document.body.appendChild(el);
    setTimeout(() => el.remove(), duration + 200);
}

setInterval(spawnFloaty, 450);

// ===== Burst hearts effect =====
function burstHearts(count = 18) {
    const items = ["💗", "💖", "💘", "✨", "⭐️", "💞"];

    for (let i = 0; i < count; i++) {
        const el = document.createElement("span");
        el.className = "floaty";
        el.textContent = items[Math.floor(Math.random() * items.length)];

        const size = 18 + Math.random() * 26;
        el.style.fontSize = `${size}px`;

        el.style.left = `${window.innerWidth / 2 + (Math.random() * 80 - 40)}px`;
        el.style.top = `${window.innerHeight / 2 + (Math.random() * 60 - 30)}px`;

        const duration = 1200 + Math.random() * 900;
        el.style.animationDuration = `${duration}ms`;

        document.body.appendChild(el);
        setTimeout(() => el.remove(), duration + 200);
    }
}

// ===================================
// CONFETTI "FIREWORKS" (no libraries)
// ===================================
function fireworkConfetti({
                              bursts = 4,
                              particlesPerBurst = 40,
                              spread = 260,      // px
                              duration = 1200    // ms
                          } = {}) {
    const colors = ["#ff4a92", "#f0146b", "#ffd166", "#06d6a0", "#4cc9f0", "#ffffff"];

    const root = document.createElement("div");
    root.style.position = "fixed";
    root.style.inset = "0";
    root.style.pointerEvents = "none";
    root.style.zIndex = "99999";
    document.body.appendChild(root);

    const startX = window.innerWidth / 2;
    const startY = window.innerHeight / 2;

    for (let b = 0; b < bursts; b++) {
        const bx = startX + (Math.random() * 220 - 110);
        const by = startY + (Math.random() * 140 - 70);

        for (let i = 0; i < particlesPerBurst; i++) {
            const p = document.createElement("span");
            const size = 6 + Math.random() * 8;

            p.style.position = "absolute";
            p.style.left = `${bx}px`;
            p.style.top = `${by}px`;
            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            p.style.borderRadius = Math.random() > 0.5 ? "2px" : "999px";
            p.style.opacity = "1";
            p.style.transform = "translate(-50%, -50%)";
            p.style.boxShadow = "0 10px 18px rgba(0,0,0,0.12)";

            // випадковий напрямок + "сила"
            const angle = Math.random() * Math.PI * 2;
            const power = 60 + Math.random() * spread;
            const dx = Math.cos(angle) * power;
            const dy = Math.sin(angle) * power;

            // анімація через Web Animations API (працює в Safari iOS)
            p.animate(
                [
                    { transform: "translate(-50%, -50%) translate(0, 0) rotate(0deg)", opacity: 1 },
                    { transform: `translate(-50%, -50%) translate(${dx}px, ${dy}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
                ],
                { duration: duration + Math.random() * 400, easing: "cubic-bezier(.2,.8,.2,1)" }
            );

            // гравітація: трохи вниз під кінець
            p.animate(
                [
                    { top: `${by}px` },
                    { top: `${by + 140 + Math.random() * 120}px` }
                ],
                { duration: duration + 500, easing: "ease-in" }
            );

            root.appendChild(p);

            setTimeout(() => p.remove(), duration + 900);
        }
    }

    setTimeout(() => root.remove(), duration + 1100);
}

// ===== YES click: show success screen + fireworks =====
if (yesBtn) {
    yesBtn.addEventListener("click", () => {
        if (envelope) {
            envelope.animate(
                [
                    { transform: "translateY(0) rotate(-2deg) scale(1)" },
                    { transform: "translateY(-18px) rotate(6deg) scale(1.08)" },
                    { transform: "translateY(0) rotate(-2deg) scale(1)" }
                ],
                { duration: 700, easing: "ease-out" }
            );
        }

        // Феєрверк/конфеті + сердечки
        fireworkConfetti({ bursts: 4, particlesPerBurst: 38, spread: 280, duration: 1200 });
        burstHearts(22);

        if (successScreen) {
            successScreen.hidden = false;
        } else {
            alert("Yay! You said YES! 💖 (add #successScreen to show the success page)");
        }
    });
}

// ===== Replay button: reset =====
function resetGame() {
    if (!yesBtn || !noBtn) return;

    if (successScreen) successScreen.hidden = true;

    noBtn.style.position = "";
    noBtn.style.left = "";
    noBtn.style.top = "";
    noBtn.style.transform = "";
    noBtn.style.zIndex = "";

    noBtn.textContent = "No 😧";
    yesBtn.textContent = "Yes 💖";

    yesScale = 1;
    yesBtn.style.transform = "scale(1)";
    noClickCount = 0;
}

if (againBtn) {
    againBtn.addEventListener("click", resetGame);
}

// ===== Envelope tap animation =====
if (envelope) {
    envelope.addEventListener("click", () => {
        envelope.animate(
            [
                { transform: "translateY(0) rotate(-2deg)" },
                { transform: "translateY(-12px) rotate(8deg)" },
                { transform: "translateY(0) rotate(-2deg)" }
            ],
            { duration: 550, easing: "ease-in-out" }
        );
    });
}

// ===== Keep NO inside on resize =====
window.addEventListener("resize", () => {
    if (noBtn && noBtn.style.position === "fixed") {
        moveNoButton();
    }
});
