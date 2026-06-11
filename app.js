document.addEventListener("DOMContentLoaded", () => {
  const curtain = document.getElementById("curtain");
  const openBtn = document.getElementById("openBtn");

  const carouselTrack = document.getElementById("carouselTrack");
  const prevPhoto = document.getElementById("prevPhoto");
  const nextPhoto = document.getElementById("nextPhoto");
  const dots = document.querySelectorAll(".dot");
  const slides = document.querySelectorAll(".photo-slide");

  let currentPhoto = 0;
  const totalPhotos = slides.length;
  let autoplayId;

  openBtn.addEventListener("click", () => {
    curtain.classList.add("open");
    document.body.classList.add("invitation-open");
  });

  function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentPhoto * 100}%)`;

    // puntos activos
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentPhoto);
    });

    // marca la diapositiva activa para aplicar zoom/sombra
    slides.forEach((s, i) => {
      s.classList.toggle('active', i === currentPhoto);
      s.setAttribute('aria-hidden', i === currentPhoto ? 'false' : 'true');
    });
  }

  nextPhoto.addEventListener("click", () => {
    currentPhoto++;

    if (currentPhoto >= totalPhotos) {
      currentPhoto = 0;
    }

    updateCarousel();
  });

  prevPhoto.addEventListener("click", () => {
    currentPhoto--;

    if (currentPhoto < 0) {
      currentPhoto = totalPhotos - 1;
    }

    updateCarousel();
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentPhoto = index;
      updateCarousel();
    });
  });

  // autoplay con posibilidad de pausa
  function startAutoplay() {
    autoplayId = setInterval(() => {
      currentPhoto++;

      if (currentPhoto >= totalPhotos) currentPhoto = 0;
      updateCarousel();
    }, 4000);
  }

  function stopAutoplay() {
    if (autoplayId) clearInterval(autoplayId);
  }

  startAutoplay();

  // pausa al pasar el cursor por el carrusel
  const carouselWindow = document.querySelector('.carousel-window');
  if (carouselWindow) {
    carouselWindow.addEventListener('mouseenter', stopAutoplay);
    carouselWindow.addEventListener('mouseleave', startAutoplay);
  }

  // navegación por teclado
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextPhoto.click();
    if (e.key === 'ArrowLeft') prevPhoto.click();
  });

  /* ===================== */
/* CUENTA REGRESIVA */
/* ===================== */

/*
  Cambia esta fecha por la fecha real del bautizo.
  Formato:
  Año-Mes-DíaTHora:Minutos:Segundos-05:00

  -05:00 es la zona horaria de Perú.
*/
const eventDate = new Date("2026-09-05T11:00:00-05:00").getTime();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const countdownMessage = document.getElementById("countdownMessage");

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  if (distance <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";

    countdownMessage.textContent = "Hoy celebramos el bautizo de Eymi Solange";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) / (1000 * 60)
  );
  const seconds = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ===================== */
/* MOSTRAR MAPA AL HACER CLIC */
/* ===================== */

const mapButtons = document.querySelectorAll(".show-map-btn");

mapButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.getAttribute("data-target");
    const mapBox = document.getElementById(targetId);
    const iframe = mapBox.querySelector("iframe");

    if (mapBox.classList.contains("hidden-map")) {
      mapBox.classList.remove("hidden-map");
      mapBox.classList.add("show");

      if (!iframe.src) {
        iframe.src = iframe.getAttribute("data-src");
      }

      button.textContent = "Ocultar mapa";
    } else {
      mapBox.classList.add("hidden-map");
      mapBox.classList.remove("show");

      button.textContent = targetId === "mapMisa"
        ? "Ver mapa de la misa"
        : "Ver mapa de la ceremonia";
    }
  });
});


  /* ===================== */
  /* REVEAL / INTERSECTION OBSERVER */
  /* ===================== */

  const revealSelector = [
    '.first-page-content',
    '.photo-header',
    '.parents-content',
    '.godmothers-content',
    '.date-content',
    '.place-content',
    '.confirm-content',
    '.family-photo',
    '.carousel-window'
  ].join(', ');

  const revealEls = document.querySelectorAll(revealSelector);

  revealEls.forEach(el => {
    el.classList.add('reveal');
    // aplicar brillo a encabezados dentro
    const heading = el.querySelector('h1, h2, h3');
    if (heading) heading.classList.add('shine');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, { root: null, rootMargin: '0px 0px -10% 0px', threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  /* ===================== */
  /* MÚSICA Y CONTROLES */
  /* ===================== */

  const bgMusic = document.getElementById('bgMusic');
  const musicBtn = document.getElementById('musicBtn');

  function updateMusicButton() {
    if (!bgMusic) return;
    musicBtn.classList.toggle('playing', !bgMusic.paused);
    musicBtn.textContent = bgMusic.paused ? '♪' : '▮▮';
  }

  if (musicBtn && bgMusic) {
    musicBtn.addEventListener('click', () => {
      if (bgMusic.paused) {
        bgMusic.play().catch(() => {});
      } else {
        bgMusic.pause();
      }
      updateMusicButton();
    });

    // Si el usuario abre la invitación, intenta reproducir (navegadores requieren gesto)
    openBtn.addEventListener('click', () => {
      if (bgMusic && bgMusic.paused) {
        bgMusic.play().catch(() => {});
        updateMusicButton();
      }
    });

    // mantener estado visual si cambia playback por otros medios
    bgMusic.addEventListener('play', updateMusicButton);
    bgMusic.addEventListener('pause', updateMusicButton);
  }

  /* ===================== */
  /* FLECHA DE SCROLL */
  /* ===================== */

  const scrollDownBtn = document.getElementById('scrollDown');
  if (scrollDownBtn) {
    scrollDownBtn.addEventListener('click', () => {
      const next = document.getElementById('fotos') || document.querySelector('section:nth-of-type(2)');
      if (next) next.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ===================== */
  /* PÉTALOS CAYENDO (GENERADOR) */
  /* ===================== */

  function createPetals(count = 18) {
    const container = document.getElementById('petals');
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const petal = document.createElement('span');
      petal.className = 'petal fall';

      const startLeft = Math.random() * 100; // vw
      const size = 12 + Math.random() * 26; // px
      const delay = Math.random() * 6; // s
      const duration = 6 + Math.random() * 7; // s

      petal.style.left = startLeft + 'vw';
      petal.style.top = -(10 + Math.random() * 20) + 'vh';
      petal.style.width = size + 'px';
      petal.style.height = (size * 1.2) + 'px';
      petal.style.opacity = 0.9 - Math.random() * 0.25;
      petal.style.animationDuration = duration + 's, ' + (3 + Math.random() * 4) + 's';
      petal.style.animationDelay = delay + 's, ' + delay + 's';
      petal.style.transform = 'rotate(' + (Math.random() * 60 - 30) + 'deg)';

      container.appendChild(petal);

      // remover tras la animación principal
      setTimeout(() => {
        petal.remove();
      }, (delay + duration + 1) * 1000);
    }
  }

  // crear pétalos al abrir la invitación
  openBtn.addEventListener('click', () => createPetals(26));

  // opción: crear pétalos suaves periódicamente
  setInterval(() => createPetals(6), 9000);



});

document.addEventListener("DOMContentLoaded", () => {
  const scrollArrow = document.getElementById("scrollArrow");
  const scrollArrowIcon = document.getElementById("scrollArrowIcon");

  let sections = Array.from(document.querySelectorAll(".invitation > section"));

  if (sections.length === 0) {
    sections = Array.from(document.querySelectorAll("section"));
  }

  if (!scrollArrow || sections.length === 0) return;

  function getCurrentSectionIndex() {
    const scrollPosition = window.scrollY + window.innerHeight / 2;
    let currentIndex = 0;

    sections.forEach((section, index) => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        currentIndex = index;
      }
    });

    return currentIndex;
  }

  function updateArrow() {
    const currentIndex = getCurrentSectionIndex();
    const isLastSection = currentIndex === sections.length - 1;

    if (isLastSection) {
      scrollArrow.classList.add("is-last");
      scrollArrowIcon.textContent = "↑";
      scrollArrow.setAttribute("aria-label", "Volver al inicio");
    } else {
      scrollArrow.classList.remove("is-last");
      scrollArrowIcon.textContent = "↓";
      scrollArrow.setAttribute("aria-label", "Ir a la siguiente sección");
    }
  }

  scrollArrow.addEventListener("click", () => {
    const currentIndex = getCurrentSectionIndex();
    const isLastSection = currentIndex === sections.length - 1;

    const nextSection = isLastSection
      ? sections[0]
      : sections[currentIndex + 1];

    nextSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  window.addEventListener("scroll", updateArrow);
  window.addEventListener("resize", updateArrow);

  updateArrow();
});

document.addEventListener("DOMContentLoaded", () => {
  const eventDate = new Date("2026-09-05T11:00:00");

  renderCalendarWeek(eventDate);
  startCountdown(eventDate);
});

function renderCalendarWeek(targetDate) {
  const monthNames = [
    "ENERO", "FEBRERO", "MARZO", "ABRIL", "MAYO", "JUNIO",
    "JULIO", "AGOSTO", "SEPTIEMBRE", "OCTUBRE", "NOVIEMBRE", "DICIEMBRE"
  ];

  const calendarMonth = document.getElementById("calendarMonth");
  const calendarYear = document.getElementById("calendarYear");
  const calendarDays = document.getElementById("calendarDays");

  if (!calendarMonth || !calendarYear || !calendarDays) return;

  calendarMonth.textContent = monthNames[targetDate.getMonth()];
  calendarYear.textContent = targetDate.getFullYear();

  const startOfWeek = new Date(targetDate);
  startOfWeek.setDate(targetDate.getDate() - targetDate.getDay());

  calendarDays.innerHTML = "";

  for (let i = 0; i < 7; i++) {
    const day = new Date(startOfWeek);
    day.setDate(startOfWeek.getDate() + i);

    const dayElement = document.createElement("span");
    dayElement.textContent = day.getDate();

    if (
      day.getDate() === targetDate.getDate() &&
      day.getMonth() === targetDate.getMonth() &&
      day.getFullYear() === targetDate.getFullYear()
    ) {
      dayElement.classList.add("active");
    }

    calendarDays.appendChild(dayElement);
  }
}

function startCountdown(targetDate) {
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;

    if (distance <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/* ===================== */
/* FLECHAS DE NAVEGACIÓN */
/* ===================== */

const scrollUpBtn = document.getElementById("scrollUpBtn");
const scrollDownBtn = document.getElementById("scrollDownBtn");

const sections = [
  document.querySelector(".first-page"),
  document.getElementById("fotos"),
  document.getElementById("padres"),
  document.getElementById("madrinas"),
  document.getElementById("fecha"),
  document.getElementById("lugar"),
  document.getElementById("confirmar")
].filter(Boolean);

function getCurrentSectionIndex() {
  let currentIndex = 0;

  sections.forEach((section, index) => {
    const rect = section.getBoundingClientRect();

    if (rect.top <= window.innerHeight / 2) {
      currentIndex = index;
    }
  });

  return currentIndex;
}

function updateScrollArrows() {
  if (!document.body.classList.contains("invitation-open")) {
    scrollUpBtn?.classList.add("is-hidden");
    scrollDownBtn?.classList.add("is-hidden");
    return;
  }

  const currentIndex = getCurrentSectionIndex();

  // En la primera sección: no mostrar flecha arriba
  if (currentIndex === 0) {
    scrollUpBtn?.classList.add("is-hidden");
  } else {
    scrollUpBtn?.classList.remove("is-hidden");
  }

  // En la última sección: no mostrar flecha abajo
  if (currentIndex === sections.length - 1) {
    scrollDownBtn?.classList.add("is-hidden");
  } else {
    scrollDownBtn?.classList.remove("is-hidden");
  }
}

scrollDownBtn?.addEventListener("click", () => {
  const currentIndex = getCurrentSectionIndex();
  const nextSection = sections[currentIndex + 1];

  if (nextSection) {
    nextSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
});

scrollUpBtn?.addEventListener("click", () => {
  const currentIndex = getCurrentSectionIndex();
  const prevSection = sections[currentIndex - 1];

  if (prevSection) {
    prevSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  }
});

window.addEventListener("scroll", updateScrollArrows);
window.addEventListener("resize", updateScrollArrows);
window.addEventListener("load", updateScrollArrows);

/* ===================== */
/* PÉTALOS PREMIUM SECTION 2 */
/* ===================== */

const premiumPhotoSection = document.querySelector(".photo-section");
let premiumPetalsLayer = document.getElementById("photoPetalsLayer");

let premiumPetalsInterval = null;
let premiumSparklesInterval = null;
let premiumPetalsActive = false;
let lastPremiumTrail = 0;

function premiumRandom(min, max) {
  return Math.random() * (max - min) + min;
}

function premiumPick(items) {
  return items[Math.floor(Math.random() * items.length)];
}

/* Crea la capa si por error no se agregó en el HTML */
if (premiumPhotoSection && !premiumPetalsLayer) {
  premiumPetalsLayer = document.createElement("div");
  premiumPetalsLayer.className = "photo-petals-layer";
  premiumPetalsLayer.id = "photoPetalsLayer";
  premiumPhotoSection.prepend(premiumPetalsLayer);
}

function createPremiumFallingPetal() {
  if (!premiumPhotoSection || !premiumPetalsLayer) return;

  const petal = document.createElement("span");

  const type = premiumPick(["normal", "normal", "normal", "big", "gold"]);
  petal.className = `premium-petal ${type === "normal" ? "" : type}`;

  const sectionWidth = premiumPhotoSection.offsetWidth;

  const size = type === "big"
    ? premiumRandom(28, 42)
    : type === "gold"
      ? premiumRandom(16, 26)
      : premiumRandom(18, 30);

  const left = premiumRandom(0, sectionWidth);
  const fallTime = premiumRandom(6.2, 10.5);
  const swingTime = premiumRandom(2.2, 4.2);
  const driftHalf = premiumRandom(-80, 80);
  const driftEnd = premiumRandom(-130, 130);
  const swingDistance = premiumRandom(14, 34);

  petal.style.left = `${left}px`;
  petal.style.setProperty("--petal-size", `${size}px`);
  petal.style.setProperty("--fall-time", `${fallTime}s`);
  petal.style.setProperty("--swing-time", `${swingTime}s`);
  petal.style.setProperty("--drift-half", `${driftHalf}px`);
  petal.style.setProperty("--drift-end", `${driftEnd}px`);
  petal.style.setProperty("--swing-distance", `${swingDistance}px`);

  premiumPetalsLayer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, fallTime * 1000 + 800);
}

function createPremiumFallingSparkle() {
  if (!premiumPhotoSection || !premiumPetalsLayer) return;

  const sparkle = document.createElement("span");
  sparkle.className = "premium-sparkle";

  const sectionWidth = premiumPhotoSection.offsetWidth;

  const size = premiumRandom(9, 18);
  const left = premiumRandom(0, sectionWidth);
  const sparkTime = premiumRandom(3.8, 6.2);
  const drift = premiumRandom(-60, 60);

  sparkle.style.left = `${left}px`;
  sparkle.style.top = `-25px`;
  sparkle.style.setProperty("--spark-size", `${size}px`);
  sparkle.style.setProperty("--spark-time", `${sparkTime}s`);
  sparkle.style.setProperty("--spark-drift", `${drift}px`);

  premiumPetalsLayer.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, sparkTime * 1000 + 500);
}

function createPremiumBurst(x, y, strong = false) {
  if (!premiumPetalsLayer) return;

  const petalCount = strong ? 24 : 14;
  const sparkleCount = strong ? 18 : 10;

  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement("span");

    const type = premiumPick(["normal", "normal", "big", "gold"]);
    petal.className = `premium-petal burst ${type === "normal" ? "" : type}`;

    const angle = premiumRandom(0, Math.PI * 2);
    const distance = strong ? premiumRandom(70, 190) : premiumRandom(45, 130);

    const burstX = Math.cos(angle) * distance;
    const burstY = Math.sin(angle) * distance;

    const size = type === "big"
      ? premiumRandom(26, 40)
      : premiumRandom(14, 28);

    petal.style.left = `${x}px`;
    petal.style.top = `${y}px`;
    petal.style.setProperty("--petal-size", `${size}px`);
    petal.style.setProperty("--burst-x", `${burstX}px`);
    petal.style.setProperty("--burst-y", `${burstY}px`);
    petal.style.setProperty("--burst-rotate", `${premiumRandom(220, 760)}deg`);
    petal.style.setProperty("--burst-scale", `${premiumRandom(0.9, 1.35)}`);

    premiumPetalsLayer.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 1500);
  }

  for (let i = 0; i < sparkleCount; i++) {
    const sparkle = document.createElement("span");
    sparkle.className = "premium-sparkle burst";

    const angle = premiumRandom(0, Math.PI * 2);
    const distance = strong ? premiumRandom(50, 170) : premiumRandom(35, 110);

    const burstX = Math.cos(angle) * distance;
    const burstY = Math.sin(angle) * distance;

    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    sparkle.style.setProperty("--spark-size", `${premiumRandom(10, 20)}px`);
    sparkle.style.setProperty("--burst-x", `${burstX}px`);
    sparkle.style.setProperty("--burst-y", `${burstY}px`);

    premiumPetalsLayer.appendChild(sparkle);

    setTimeout(() => {
      sparkle.remove();
    }, 1100);
  }
}

function createPremiumTrail(x, y) {
  if (!premiumPetalsLayer) return;

  const petal = document.createElement("span");
  petal.className = "premium-petal trail";

  petal.style.left = `${x}px`;
  petal.style.top = `${y}px`;
  petal.style.setProperty("--petal-size", `${premiumRandom(12, 20)}px`);
  petal.style.setProperty("--trail-x", `${premiumRandom(-25, 25)}px`);
  petal.style.setProperty("--trail-y", `${premiumRandom(25, 70)}px`);

  premiumPetalsLayer.appendChild(petal);

  setTimeout(() => {
    petal.remove();
  }, 1500);

  const sparkle = document.createElement("span");
  sparkle.className = "premium-sparkle trail";

  sparkle.style.left = `${x}px`;
  sparkle.style.top = `${y}px`;
  sparkle.style.setProperty("--spark-size", `${premiumRandom(8, 14)}px`);
  sparkle.style.setProperty("--trail-x", `${premiumRandom(-20, 20)}px`);
  sparkle.style.setProperty("--trail-y", `${premiumRandom(15, 50)}px`);

  premiumPetalsLayer.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 1200);
}

function startPremiumPhotoPetals() {
  if (premiumPetalsActive) return;

  premiumPetalsActive = true;

  const isMobile = window.innerWidth <= 768;

  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      createPremiumFallingPetal();
    }, i * 180);
  }

  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      createPremiumFallingSparkle();
    }, i * 220);
  }

  premiumPetalsInterval = setInterval(() => {
    createPremiumFallingPetal();
  }, isMobile ? 650 : 420);

  premiumSparklesInterval = setInterval(() => {
    createPremiumFallingSparkle();
  }, isMobile ? 950 : 650);
}

function stopPremiumPhotoPetals() {
  premiumPetalsActive = false;

  if (premiumPetalsInterval) {
    clearInterval(premiumPetalsInterval);
    premiumPetalsInterval = null;
  }

  if (premiumSparklesInterval) {
    clearInterval(premiumSparklesInterval);
    premiumSparklesInterval = null;
  }
}

if (premiumPhotoSection && premiumPetalsLayer) {
  const premiumObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && document.body.classList.contains("invitation-open")) {
          startPremiumPhotoPetals();
        } else {
          stopPremiumPhotoPetals();
        }
      });
    },
    {
      threshold: 0.35
    }
  );

  premiumObserver.observe(premiumPhotoSection);

  /* Clic general en la sección */
  premiumPhotoSection.addEventListener("click", (e) => {
    const rect = premiumPhotoSection.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clickedImage = e.target.closest(".photo-slide img");

    createPremiumBurst(x, y, Boolean(clickedImage));
  });

  /* Movimiento del mouse con rastro */
  premiumPhotoSection.addEventListener("pointermove", (e) => {
    if (!premiumPetalsActive) return;

    const now = Date.now();

    if (now - lastPremiumTrail < 90) return;

    lastPremiumTrail = now;

    const rect = premiumPhotoSection.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    createPremiumTrail(x, y);
  });

  /* Toque en celular */
  premiumPhotoSection.addEventListener(
    "touchstart",
    (e) => {
      if (!premiumPetalsActive) return;

      const touch = e.touches[0];
      const rect = premiumPhotoSection.getBoundingClientRect();

      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;

      createPremiumBurst(x, y, true);
    },
    { passive: true }
  );
}

/* ===================== */
/* CORAZONES DORADOS MINIMALISTAS - SECTION 3 */
/* ===================== */

const parentsSection = document.querySelector(".parents-section");
const goldHeartsLayer = document.getElementById("goldHeartsLayer");

let goldHeartsInterval = null;
let goldHeartsActive = false;

function goldRandom(min, max) {
  return Math.random() * (max - min) + min;
}

function createGoldHeart() {
  if (!parentsSection || !goldHeartsLayer) return;

  const heart = document.createElement("span");
  heart.className = Math.random() > 0.55 ? "gold-heart soft" : "gold-heart";

  /* Más minimalista: casi siempre contorno */
  heart.textContent = Math.random() > 0.2 ? "♡" : "♥";

  const sectionWidth = parentsSection.offsetWidth;
  const sectionHeight = parentsSection.offsetHeight;

  const startX = goldRandom(20, sectionWidth - 30);
  const startY = goldRandom(sectionHeight * 0.55, sectionHeight - 20);

  const size = goldRandom(12, 22);
  const duration = goldRandom(5.8, 8.5);
  const driftX = goldRandom(-18, 18);
  const driftEnd = goldRandom(-24, 24);

  heart.style.left = `${startX}px`;
  heart.style.top = `${startY}px`;
  heart.style.setProperty("--heart-size", `${size}px`);
  heart.style.setProperty("--heart-duration", `${duration}s`);
  heart.style.setProperty("--drift-x", `${driftX}px`);
  heart.style.setProperty("--drift-end", `${driftEnd}px`);

  goldHeartsLayer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000 + 400);
}

function startGoldHearts() {
  if (goldHeartsActive) return;
  goldHeartsActive = true;

  for (let i = 0; i < 8; i++) {
    setTimeout(() => createGoldHeart(), i * 500);
  }

  goldHeartsInterval = setInterval(() => {
    createGoldHeart();
  }, 1100);
}

function stopGoldHearts() {
  goldHeartsActive = false;

  if (goldHeartsInterval) {
    clearInterval(goldHeartsInterval);
    goldHeartsInterval = null;
  }
}

if (parentsSection && goldHeartsLayer) {
  const parentsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && document.body.classList.contains("invitation-open")) {
          startGoldHearts();
        } else {
          stopGoldHearts();
        }
      });
    },
    { threshold: 0.35 }
  );

  parentsObserver.observe(parentsSection);
}