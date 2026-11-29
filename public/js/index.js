const body = document.body;
let themeToggle;

let typeInterval;

function initTypingAnimation() {
  const typingTextElement = document.getElementById("typing-text");
  if (!typingTextElement) return;

  const staticPart = "an 18 year old who likes to ";
  const phrases = ["Program", "Do Maths"];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentPhrase = phrases[phraseIndex];
    const displayedText = currentPhrase.substring(0, charIndex);

    typingTextElement.innerHTML =
      staticPart + displayedText + '<span class="typing-cursor"></span>';

    if (!isDeleting && charIndex < currentPhrase.length) {
      charIndex++;
      typeInterval = setTimeout(type, 100);
    } else if (isDeleting && charIndex > 0) {
      charIndex--;
      typeInterval = setTimeout(type, 50);
    } else if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typeInterval = setTimeout(type, 1500);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeInterval = setTimeout(type, 500);
    }
  }

  type();
}

function setTheme(mode) {
  if (!themeToggle) {
    themeToggle = document.getElementById("theme-toggle");
  }

  const iconElement = themeToggle.querySelector("i");

  if (mode === "light") {
    body.classList.add("light-mode");
    iconElement.classList.remove("fa-moon");
    iconElement.classList.add("fa-sun");
    localStorage.setItem("theme", "light");
  } else {
    body.classList.remove("light-mode");
    iconElement.classList.remove("fa-sun");
    iconElement.classList.add("fa-moon");
    localStorage.setItem("theme", "dark");
  }

  updateCarouselTheme();
}

function togglePageTheme() {
  if (body.classList.contains("light-mode")) {
    setTheme("dark");
  } else {
    setTheme("light");
  }
}
function animateProgressBar(bar) {
  const target = parseInt(bar.getAttribute("data-progress"), 10);
  let current = 0;

  const duration = 1200;

  const intervalTime = 16;

  const increment = target / (duration / intervalTime);

  const counter = setInterval(() => {
    current += increment;

    if (current >= target) {
      current = target;
      clearInterval(counter);
    }

    bar.textContent = Math.round(current) + "%";
  }, intervalTime);

  bar.style.width = target + "%";
}

document.addEventListener("DOMContentLoaded", function () {
  themeToggle = document.getElementById("theme-toggle");

  const storedTheme = localStorage.getItem("theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)");

  if (storedTheme) {
    setTheme(storedTheme);
  } else if (prefersLight.matches) {
    setTheme("light");
  } else {
    setTheme("dark");
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href");
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
        });

        if (history.pushState) {
          const baseUrl =
            window.location.protocol +
            "//" +
            window.location.host +
            window.location.pathname;
          history.pushState(null, null, baseUrl);
        }
      }
    });
  });

  const currentYearSpan = document.getElementById("current-year");
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }

  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (pageYOffset >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href").includes(current)) {
        link.classList.add("active");
      }
    });
  });

  const contactForm = document.querySelector("form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      console.log("Form submission attempted (currently disabled).");
    });
  }

  const scrollAnimatedElements = document.querySelectorAll(".scroll-animate");

  const observerOptions = {
    root: null,

    rootMargin: "0px",

    threshold: 0.1,
  };

  const observerCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        const bars = entry.target.querySelectorAll(".progress-bar");
        bars.forEach((bar) => {
          if (!bar.dataset.animate) {
            bar.dataset.animated = "true";
            animateProgressBar(bar);
          }
        });

        // <-- Remove this line to keep observing
      } else {
        entry.target.classList.remove("is-visible");
      }
    });
  };

  const observer = new IntersectionObserver(observerCallback, observerOptions);

  scrollAnimatedElements.forEach((element) => {
    observer.observe(element);
  });

  const typingElement = document.getElementById("typing-text");
  if (typingElement && typingElement.classList.contains("scroll-animate")) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id === "typing-text") {
            initTypingAnimation();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 },
    );

    observer.observe(typingElement);
  } else {
    initTypingAnimation();
  }
});

function isMobile() {
  return window.innerWidth < 768;
}

function isLightMode() {
  return document.body.classList.contains("light-mode");
}

function updateCarouselTheme() {
  const carousels = document.querySelectorAll(".carousel");

  carousels.forEach((carousel) => {
    if (carousel.classList.contains("d-none")) return;

    if (isLightMode()) {
      carousel.classList.add("carousel-dark");
    } else {
      carousel.classList.remove("carousel-dark");
    }
  });
}

function updateCardsDisplay() {
  const activeCategory = document
    .querySelector("#carouselExampleIndicators .carousel-item.active h3")
    .textContent.toLowerCase();

  const noJobsCard = document.querySelector("#noJobsCard");
  if (activeCategory.includes("work")) {
    noJobsCard.classList.remove("d-none");
  } else {
    noJobsCard.classList.add("d-none");
  }

  const cardCarousels = document.querySelectorAll(".cards-carousel");
  cardCarousels.forEach((carousel) => {
    if (
      activeCategory.includes("education") &&
      carousel.id === "certificateCards"
    ) {
      carousel.classList.remove("d-none");
    } else if (activeCategory.includes("work") && carousel.id === "workCards") {
      carousel.classList.remove("d-none");
    } else {
      carousel.classList.add("d-none");
    }
  });

  updateCarouselTheme();
}

const categoryCarousel = document.getElementById("carouselExampleIndicators");
categoryCarousel.addEventListener("slid.bs.carousel", updateCardsDisplay);
window.addEventListener("resize", updateCarouselTheme);
window.addEventListener("DOMContentLoaded", () => {
  updateCardsDisplay();
});

function animateProgressBars(container) {
  const bars = container.querySelectorAll(".progress-bar");

  bars.forEach((bar) => {
    const value = bar.getAttribute("data-progress");
    bar.style.width = value + "%";
  });
}
