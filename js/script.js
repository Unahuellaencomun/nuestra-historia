
document.addEventListener("DOMContentLoaded", () => {
  // Pantalla de contraseña
  const passwordScreen = document.getElementById("password-screen");
  const passwordForm = document.getElementById("password-form");
  const passwordInput = document.getElementById("password-input");
  const passwordError = document.getElementById("password-error");
  const passwordCard = document.querySelector(".password-card");
  const correctPassword = "140511";
  const unlockedKey = "nuestra-historia-unlocked";

  if (passwordScreen && passwordForm && passwordInput && passwordError && passwordCard) {
    if (sessionStorage.getItem(unlockedKey) === "true") {
      document.body.classList.remove("password-locked");
      passwordScreen.hidden = true;
    }

    passwordForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (passwordInput.value === correctPassword) {
        sessionStorage.setItem(unlockedKey, "true");
        passwordScreen.hidden = true;
        document.body.classList.remove("password-locked");
        passwordInput.value = "";
      } else {
        passwordError.hidden = false;
        passwordCard.classList.remove("is-wrong");
        void passwordCard.offsetWidth;
        passwordCard.classList.add("is-wrong");
        passwordInput.select();
      }
    });
  }

  // 1. Abrir y cerrar la carta
  const openLetterButton = document.getElementById("open-letter");
  const letterContent = document.getElementById("letter-content");

  if (openLetterButton && letterContent) {
    openLetterButton.addEventListener("click", () => {
      const isHidden = letterContent.hidden;

      letterContent.hidden = !isHidden;
      openLetterButton.textContent = isHidden
        ? "Cerrar nuestra carta 💌"
        : "Abrir mi carta 💌";

      if (isHidden) {
        letterContent.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }
    });
  }

  // 2. Crear pequeños corazones flotantes
  const heartsContainer = document.querySelector(".floating-hearts");

  if (heartsContainer) {
    for (let i = 0; i < 12; i++) {
      const heart = document.createElement("span");

      heart.classList.add("floating-heart");
      heart.textContent = "♥";
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.animationDelay = `${Math.random() * 12}s`;
      heart.style.animationDuration = `${10 + Math.random() * 10}s`;

      heartsContainer.appendChild(heart);
    }
  }

  // 3. Crear partículas luminosas
  const particlesContainer = document.querySelector(".particles");

  if (particlesContainer) {
    for (let i = 0; i < 18; i++) {
      const particle = document.createElement("span");

      particle.classList.add("particle");
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.top = `${Math.random() * 100}%`;
      particle.style.animationDelay = `${Math.random() * 5}s`;

      particlesContainer.appendChild(particle);
    }
  }

  // 4. Animaciones al desplazarse por la página
  const elementsToReveal = document.querySelectorAll(
    ".section-heading, .memory-card, .timeline-item, .letter-card, .music-card, .final-content"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    elementsToReveal.forEach((element) => {
      element.classList.add("reveal");
      observer.observe(element);
    });
  } else {
    elementsToReveal.forEach((element) => {
      element.classList.add("visible");
    });
  }
});
