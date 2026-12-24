const screens = [...document.querySelectorAll(".screen")];
const progress = document.getElementById("progressBar");
let current = 0;

function showScreen(index) {
  screens[current].classList.remove("active");
  current = index;
  screens[current].classList.add("active");
  progress.style.width = `${((index + 1) / screens.length) * 100}%`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.getElementById("startBtn").addEventListener("click", () => showScreen(1));

const envelope = document.getElementById("envelope");
function openEnvelope() {
  if (envelope.classList.contains("open")) return;
  envelope.classList.add("open");
  document.getElementById("envelopeCaption").textContent = "A little birthday wish, just for you.";
  document.querySelector("#letterScreen .subtext").textContent = "Your surprise is waiting…";
  setTimeout(() => showScreen(2), 1250);
}
envelope.addEventListener("click", openEnvelope);
envelope.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openEnvelope(); }
});

document.querySelectorAll(".next-btn").forEach(button => {
  button.addEventListener("click", () => showScreen(current + 1));
});

document.getElementById("giftBtn").addEventListener("click", () => {
  const giftScreen = document.getElementById("giftScreen");
  document.getElementById("giftBtn").classList.add("open");
  giftScreen.classList.add("revealed");
  document.getElementById("finalMessage").classList.add("show");
  document.getElementById("giftHint").textContent = "Surprise!";
  launchConfetti();
});

function launchConfetti() {
  const symbols = ["✦", "✿", "♡", "✧", "·"];
  for (let i = 0; i < 38; i++) {
    const piece = document.createElement("span");
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    Object.assign(piece.style, {
      position: "fixed", left: `${Math.random() * 100}vw`, top: "-25px",
      zIndex: "20", pointerEvents: "none", color: ["#b96f7c", "#d8a5a4", "#9c7885", "#d2a77d"][i % 4],
      fontSize: `${12 + Math.random() * 16}px`,
      transition: `transform ${2.5 + Math.random() * 2}s linear, opacity 3.5s`
    });
    document.body.appendChild(piece);
    requestAnimationFrame(() => {
      piece.style.transform = `translate(${Math.random() * 120 - 60}px, ${window.innerHeight + 70}px) rotate(${Math.random() * 500}deg)`;
      piece.style.opacity = "0";
    });
    setTimeout(() => piece.remove(), 5000);
  }
}
