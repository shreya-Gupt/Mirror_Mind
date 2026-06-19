// ===============================
// Smooth Scroll for Navbar
// ===============================

document.querySelectorAll("nav a").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// ===============================
// Hero Button
// ===============================

const journeyBtn = document.getElementById("journeyBtn");

journeyBtn.addEventListener("click", () => {
  document.querySelector("#emotion").scrollIntoView({
    behavior: "smooth",
  });
});

// ===============================
// Header Shadow
// ===============================

window.addEventListener("scroll", () => {
  const header = document.querySelector("header");

  if (window.scrollY > 50) {
    header.style.boxShadow = "0 10px 25px rgba(0,0,0,.08)";
    header.style.background = "rgba(255,255,255,.95)";
  } else {
    header.style.boxShadow = "none";
    header.style.background = "rgba(255,255,255,.9)";
  }
});

// ===============================
// Emotion Cards
// ===============================

const emotions = document.querySelectorAll(".emotion");

emotions.forEach((card) => {
  card.addEventListener("click", () => {
    emotions.forEach((c) => {
      c.style.background = "white";
      c.style.color = "#173B56";
    });

    card.style.background = "#6FD3E8";
    card.style.color = "white";

    setTimeout(() => {
      document.querySelector(".timeline").scrollIntoView({
        behavior: "smooth",
      });
    }, 500);
  });
});

// ===============================
// Progress Bar Animation
// ===============================

const bar = document.getElementById("bar");

const percent = document.getElementById("percent");

let value = 0;

function animateProgress() {
  const timer = setInterval(() => {
    value++;

    bar.style.width = value + "%";

    percent.innerHTML = value + "%";

    if (value >= 92) {
      clearInterval(timer);
    }
  }, 20);
}

// ===============================
// Scroll Reveal Animation
// ===============================

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";

      entry.target.style.transform = "translateY(0px)";
    }
  });
});

document.querySelectorAll(".card,.emotion,.story,.step").forEach((el) => {
  el.style.opacity = "0";

  el.style.transform = "translateY(60px)";

  el.style.transition = "1s";

  observer.observe(el);
});

// ===============================
// Animate Progress when Visible
// ===============================

const progressSection = document.querySelector(".progressSection");

const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      animateProgress();
    }
  });
});

progressObserver.observe(progressSection);

// ===============================
// Card Hover Animation
// ===============================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.03)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0px) scale(1)";
  });
});

// ===============================
// Story Hover
// ===============================

const stories = document.querySelectorAll(".story");

stories.forEach((story) => {
  story.addEventListener("mouseenter", () => {
    story.style.boxShadow = "0 20px 40px rgba(111,211,232,.3)";
  });

  story.addEventListener("mouseleave", () => {
    story.style.boxShadow = "0 8px 20px rgba(111,211,232,.15)";
  });
});

// ===============================
// CTA Button
// ===============================

const cta = document.querySelector(".cta button");

cta.addEventListener("click", () => {
  alert("Thank you for choosing your health today ❤️");
});

// ===============================
// Floating Hero Animation
// ===============================

const doctorCard = document.querySelector(".doctor-card");

let float = 0;

setInterval(() => {
  float += 0.03;

  doctorCard.style.transform = `translateY(${Math.sin(float) * 8}px)`;
}, 30);

// ===============================
// Logo Animation
// ===============================

const logo = document.querySelector(".logo");

logo.addEventListener("mouseenter", () => {
  logo.style.transform = "rotate(-5deg) scale(1.05)";
});

logo.addEventListener("mouseleave", () => {
  logo.style.transform = "rotate(0deg) scale(1)";
});

// ===============================
// Welcome Animation
// ===============================

window.onload = () => {
  document.body.style.opacity = "0";

  setTimeout(() => {
    document.body.style.transition = "1s";

    document.body.style.opacity = "1";
  }, 100);
};
