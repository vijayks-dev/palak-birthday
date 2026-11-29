(() => {
  const welcomeScreen = document.querySelector("#welcome-screen");
  const openSurpriseButton = document.querySelector("#open-surprise");
  const celebrateButton = document.querySelector("#celebrate-button");
  const interactiveGift = document.querySelector("#interactive-gift");
  const giftMessage = document.querySelector("#gift-message");
  const giftHint = document.querySelector("#gift-hint");
  const wishButton = document.querySelector("#wish-button");
  const wishMessage = document.querySelector("#wish-message");
  const wishCake = document.querySelector(".wish-cake");
  const revealButton = document.querySelector("#reveal-button");
  const finalDialog = document.querySelector("#final-dialog");
  const dialogCloseButton = document.querySelector("#dialog-close");
  const musicToggle = document.querySelector("#music-toggle");
  const birthdayAudio = document.querySelector("#birthday-audio");
  const musicStatus = document.querySelector("#music-status");
  const confettiCanvas = document.querySelector("#confetti-canvas");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const context = confettiCanvas.getContext("2d");
  let confettiPieces = [];
  let animationFrame = 0;

  function resizeCanvas() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    confettiCanvas.width = Math.floor(window.innerWidth * pixelRatio);
    confettiCanvas.height = Math.floor(window.innerHeight * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function drawConfetti() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    confettiPieces = confettiPieces.filter((piece) => piece.y < window.innerHeight + 20 && piece.opacity > 0);
    confettiPieces.forEach((piece) => {
      piece.x += piece.speedX;
      piece.y += piece.speedY;
      piece.rotation += piece.spin;
      piece.opacity -= 0.003;
      context.save();
      context.globalAlpha = Math.max(0, piece.opacity);
      context.translate(piece.x, piece.y);
      context.rotate(piece.rotation);
      context.fillStyle = piece.color;
      context.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.65);
      context.restore();
    });
    if (confettiPieces.length) {
      animationFrame = window.requestAnimationFrame(drawConfetti);
    } else {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      animationFrame = 0;
    }
  }

  function celebrate(amount = 120) {
    if (reducedMotion) return;
    const colors = ["#f7a5c4", "#d9b8fa", "#ffe4ad", "#fff1f6", "#dca3cc", "#ffd0bd"];
    const originX = window.innerWidth / 2;
    const originY = Math.max(80, window.innerHeight * 0.33);
    for (let index = 0; index < amount; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 5;
      confettiPieces.push({
        x: originX + (Math.random() - 0.5) * 90,
        y: originY + (Math.random() - 0.5) * 40,
        speedX: Math.cos(angle) * speed,
        speedY: Math.sin(angle) * speed - 2,
        size: 4 + Math.random() * 7,
        spin: (Math.random() - 0.5) * 0.2,
        rotation: Math.random() * Math.PI,
        opacity: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
    if (!animationFrame) animationFrame = window.requestAnimationFrame(drawConfetti);
  }

  openSurpriseButton.addEventListener("click", () => {
    welcomeScreen.classList.add("is-dismissed");
    document.body.classList.add("surprise-open");
    window.setTimeout(() => {
      document.querySelector("#celebration").scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
      celebrate(90);
    }, reducedMotion ? 0 : 280);
  });

  celebrateButton.addEventListener("click", () => celebrate(170));

  interactiveGift.addEventListener("click", () => {
    const isOpen = interactiveGift.classList.toggle("is-open");
    interactiveGift.setAttribute("aria-expanded", String(isOpen));
    giftMessage.hidden = !isOpen;
    giftHint.hidden = isOpen;
    if (isOpen) celebrate(70);
  });

  wishButton.addEventListener("click", () => {
    const isWished = wishCake.classList.toggle("is-wished");
    wishMessage.hidden = !isWished;
    wishButton.innerHTML = isWished
      ? 'Wish made <span aria-hidden="true">💫</span>'
      : 'Make a wish <span aria-hidden="true">✨</span>';
    if (isWished) celebrate(95);
  });

  revealButton.addEventListener("click", () => {
    if (typeof finalDialog.showModal === "function") {
      finalDialog.showModal();
      celebrate(210);
    } else {
      finalDialog.setAttribute("open", "");
      celebrate(210);
    }
  });

  dialogCloseButton.addEventListener("click", () => {
    if (typeof finalDialog.close === "function") finalDialog.close();
    else finalDialog.removeAttribute("open");
  });

  finalDialog.addEventListener("click", (event) => {
    if (event.target === finalDialog) {
      if (typeof finalDialog.close === "function") finalDialog.close();
      else finalDialog.removeAttribute("open");
    }
  });

  musicToggle.addEventListener("click", async () => {
    if (birthdayAudio.paused) {
      try {
        await birthdayAudio.play();
        musicToggle.classList.add("is-playing");
        musicToggle.setAttribute("aria-pressed", "true");
        musicToggle.setAttribute("aria-label", "Pause birthday music");
        musicToggle.querySelector(".music-toggle__label").textContent = "Music on";
        musicStatus.textContent = "Birthday music is playing.";
      } catch (error) {
        musicStatus.textContent = "Add your own MP3 file at music/birthday.mp3 to play birthday music.";
        musicToggle.setAttribute("aria-label", "Birthday music file not found. Add music/birthday.mp3");
      }
    } else {
      birthdayAudio.pause();
      musicToggle.classList.remove("is-playing");
      musicToggle.setAttribute("aria-pressed", "false");
      musicToggle.setAttribute("aria-label", "Play birthday music");
      musicToggle.querySelector(".music-toggle__label").textContent = "Music off";
      musicStatus.textContent = "Birthday music paused.";
    }
  });

  birthdayAudio.addEventListener("error", () => {
    musicToggle.classList.remove("is-playing");
    musicToggle.setAttribute("aria-pressed", "false");
    musicToggle.querySelector(".music-toggle__label").textContent = "Music off";
    musicStatus.textContent = "Add your own MP3 file at music/birthday.mp3 to play birthday music.";
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal-on-scroll").forEach((element) => revealObserver.observe(element));
  } else {
    document.querySelectorAll(".reveal-on-scroll").forEach((element) => element.classList.add("is-visible"));
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas, { passive: true });
})();
