// Change the password here if you want a different one.
const SECRET_PASSWORD = "08022027";

document.addEventListener("DOMContentLoaded", () => {
  createFloatingHearts();

  const page = document.body.dataset.page;

  if (page === "welcome") {
    const form = document.getElementById("password-form");
    const input = document.getElementById("password");
    const message = document.getElementById("password-message");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (input.value.trim() === SECRET_PASSWORD) {
        message.textContent = "A little magic is on its way… 💗";
        sessionStorage.setItem("birthdayUnlocked", "yes");
        window.location.href = "birthday.html";
      } else {
        message.textContent = "That isn't the secret password. Try again, sweetheart. ♡";
        input.value = "";
        input.focus();
      }
    });
  }

  if (page === "letter") {
    const scene = document.getElementById("envelope-scene");
    const openButton = document.getElementById("open-envelope");
    const letter = document.getElementById("birthday-letter");
    const caption = document.getElementById("envelope-caption");
    const readAgain = document.getElementById("read-again");
    const youtubePlayer = document.getElementById("birthday-youtube");

    // Attempt to start the song as soon as the letter page loads.
    // Some browsers block autoplay with sound; the visible YouTube player
    // remains available so the visitor can press Play if needed.
    if (youtubePlayer && youtubePlayer.dataset.embedUrl) {
      youtubePlayer.src = youtubePlayer.dataset.embedUrl;
    }

    openButton.addEventListener("click", () => {
      if (scene.classList.contains("opening")) return;
      scene.classList.add("opening");
      caption.textContent = "A little message, from my heart to yours…";
      openButton.disabled = true;

      window.setTimeout(() => {
        scene.classList.add("fade-away");
        letter.classList.remove("hidden");
        requestAnimationFrame(() => letter.classList.add("revealed"));
        burstHearts();
        window.setTimeout(() => scene.classList.add("hidden"), 500);
      }, 1150);
    });

    readAgain.addEventListener("click", () => {
      letter.classList.remove("revealed");
      window.setTimeout(() => {
        letter.classList.add("hidden");
        scene.classList.remove("hidden", "opening", "fade-away");
        openButton.disabled = false;
        caption.textContent = "Made with love. Open when you're ready. 💗";
      }, 350);
    });
  }

  if (page === "birthday") {
    const cutButton = document.getElementById("cut-ribbon");
    const giftBox = document.getElementById("gift-box");
    const caption = document.getElementById("ribbon-caption");
    const letterLink = document.getElementById("letter-link");
    const cakeButton = document.getElementById("cut-cake");
    const cakeStage = document.getElementById("cake-stage");
    const cakeInstruction = document.getElementById("cake-instruction");
    const cakeMessage = document.getElementById("cake-after-message");
    const cakeMusicNote = document.getElementById("cake-music-note");
    let birthdayTuneStarted = false;

    if (cakeButton) {
      cakeButton.addEventListener("click", () => {
        if (cakeButton.disabled) return;
        cakeButton.disabled = true;
        cakeStage.classList.add("cut");
        cakeInstruction.textContent = "The knife makes a little cut, and your slice is served! 💗";
        cakeMusicNote.textContent = "♪ Happy Birthday to You ♫";
        playHappyBirthdayTune();
        launchCakeConfetti();
        window.setTimeout(() => {
          cakeMessage.classList.remove("hidden");
          cakeInstruction.textContent = "Your birthday wish is on its way! ✨";
          cakeButton.textContent = "Cake cut with love ♥";
        }, 850);
      });
    }

    cutButton.addEventListener("click", () => {
      giftBox.classList.add("open");
      caption.textContent = "Surprise! There's something from my heart for you. 💕";
      cutButton.classList.add("hidden");
      letterLink.classList.remove("hidden");
      burstHearts();
    });
  }
});

function createFloatingHearts() {
  const field = document.querySelector(".heart-field");
  if (!field) return;
  const symbols = ["♡", "♥", "ღ", "💕"];
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${14 + Math.random() * 24}px`;
    heart.style.animationDuration = `${9 + Math.random() * 12}s`;
    heart.style.animationDelay = `${Math.random() * 12}s`;
    field.appendChild(heart);
  }
}

function burstHearts() {
  const field = document.querySelector(".heart-field");
  if (!field) return;
  for (let i = 0; i < 22; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = "♥";
    heart.style.left = `${10 + Math.random() * 80}%`;
    heart.style.bottom = "35%";
    heart.style.fontSize = `${16 + Math.random() * 20}px`;
    heart.style.animationDuration = `${2 + Math.random() * 2}s`;
    field.appendChild(heart);
    setTimeout(() => heart.remove(), 4500);
  }
}


/* A gentle synthesized Happy Birthday melody; no external audio file required. */
function playHappyBirthdayTune() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    // Audio is still available; reduced-motion preference only affects visuals.
  }
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const context = new AudioContextClass();
    context.resume();
    const master = context.createGain();
    master.gain.setValueAtTime(0.0001, context.currentTime);
    master.gain.exponentialRampToValueAtTime(0.12, context.currentTime + 0.08);
    master.connect(context.destination);

    // Notes for the traditional public-domain Happy Birthday melody.
    const melody = [
      [392, .28], [392, .18], [440, .48], [392, .48], [523.25, .48], [493.88, .85],
      [392, .28], [392, .18], [440, .48], [392, .48], [587.33, .48], [523.25, .85],
      [392, .28], [392, .18], [783.99, .48], [659.25, .48], [523.25, .48], [493.88, .48], [440, .85],
      [698.46, .28], [698.46, .18], [659.25, .48], [523.25, .48], [587.33, .48], [523.25, 1.0]
    ];
    let cursor = context.currentTime + 0.12;
    melody.forEach(([frequency, duration]) => {
      const oscillator = context.createOscillator();
      const noteGain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(frequency, cursor);
      noteGain.gain.setValueAtTime(0.0001, cursor);
      noteGain.gain.exponentialRampToValueAtTime(0.75, cursor + 0.025);
      noteGain.gain.setValueAtTime(0.65, cursor + Math.max(0.04, duration - 0.07));
      noteGain.gain.exponentialRampToValueAtTime(0.0001, cursor + duration);
      oscillator.connect(noteGain);
      noteGain.connect(master);
      oscillator.start(cursor);
      oscillator.stop(cursor + duration + 0.02);
      cursor += duration + 0.045;
    });
    master.gain.setValueAtTime(0.12, cursor);
    master.gain.exponentialRampToValueAtTime(0.0001, cursor + 0.7);
    window.setTimeout(() => context.close(), (cursor - context.currentTime + 900) * 1000);
  } catch (error) {
    console.warn("Birthday melody could not start in this browser.", error);
  }
}

function launchCakeConfetti() {
  const colors = ["#f26b9b", "#ffd166", "#8ecae6", "#b8a1e3", "#ff9f8e", "#91c9a7"];
  for (let i = 0; i < 95; i++) {
    const piece = document.createElement("span");
    piece.className = "cake-confetti";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > .5 ? "50%" : "2px";
    piece.style.setProperty("--fall-time", `${2.1 + Math.random() * 2.4}s`);
    piece.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    piece.style.animationDelay = `${Math.random() * .65}s`;
    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 5200);
  }
}
