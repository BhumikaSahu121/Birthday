const birthday = new Date(2026, 11, 30, 0, 0, 0);
const countdown = document.getElementById("countdown");

function updateCountdown() {
  const now = new Date();
  const difference = birthday.getTime() - now.getTime();

  if (difference <= 0) {
    countdown.innerHTML = '<p class="birthday-now">It’s your day, Shadab! Happy Birthday ❤️</p>';
    return;
  }

  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference % 86400000) / 3600000);
  const minutes = Math.floor((difference % 3600000) / 60000);
  const seconds = Math.floor((difference % 60000) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

const overlay = document.getElementById("letterOverlay");
const openLetter = document.getElementById("openLetter");
const closeLetter = document.getElementById("closeLetter");

function showLetter() {
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
  closeLetter.focus();
}
function hideLetter() {
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
  openLetter.focus();
}
openLetter.addEventListener("click", showLetter);
closeLetter.addEventListener("click", hideLetter);
overlay.addEventListener("click", (event) => {
  if (event.target === overlay) hideLetter();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && overlay.classList.contains("show")) hideLetter();
});

const audio = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");

musicToggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      musicLabel.textContent = "Pause our song";
      musicToggle.setAttribute("aria-label", "Pause background music");
    } catch (error) {
      musicLabel.textContent = "Add your MP3 first";
      alert("Add your music file as assets/romantic-music.mp3, then try again.");
    }
  } else {
    audio.pause();
    musicLabel.textContent = "Play our song";
    musicToggle.setAttribute("aria-label", "Play background music");
  }
});

// A gentle burst of floating hearts when the letter is opened.
function heartBurst() {
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.textContent = Math.random() > 0.5 ? "♥" : "✦";
    heart.className = "floating-heart";
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.setProperty("--drift", `${(Math.random() - 0.5) * 150}px`);
    heart.style.animationDuration = `${2.4 + Math.random() * 1.8}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4500);
  }
}
openLetter.addEventListener("click", heartBurst);
