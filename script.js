const lenis = new Lenis();
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
// smooth scroll function
requestAnimationFrame(raf);

const element = document.getElementById("glitch-text");

// The strings are 18 characters, not 7.
const states = ["FRONT-END", "DEVELOPER"];
let currentStateIndex = 0;
const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

let animationId = null;
let cycleTimer = null;

function triggerGlitchTransition() {
  const currentWord = states[currentStateIndex];
  currentStateIndex = (currentStateIndex + 1) % states.length;
  const targetWord = states[currentStateIndex];

  let iterations = 0;
  // Speed multiplier: 0.5 means it takes 2 frames (approx 33ms) per character lock
  const speed = 0.1;

  function animate() {
    if (iterations >= targetWord.length) {
      element.innerText = targetWord;
      cancelAnimationFrame(animationId);
      return;
    }

    element.innerText = currentWord
      .split("")
      .map((letter, index) => {
        // 1. Skip glitching entirely if the characters are identical
        // This solves your "DEVELOPER" repetition issue
        if (currentWord[index] === targetWord[index]) {
          return targetWord[index];
        }

        // 2. Lock the new character once the iteration passes its index
        if (index < Math.floor(iterations)) {
          return targetWord[index];
        }

        // 3. Glitch the active character
        if (index === Math.floor(iterations)) {
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        }

        // 4. Hold the old character
        return letter;
      })
      .join("");

    iterations += speed;
    animationId = requestAnimationFrame(animate);
  }

  animationId = requestAnimationFrame(animate);
}

// Manage lifecycle to solve background tab performance issues
function startCycle() {
  if (!cycleTimer) {
    cycleTimer = setInterval(triggerGlitchTransition, 6000);
  }
}

function stopCycle() {
  clearInterval(cycleTimer);
  cycleTimer = null;
  if (animationId) {
    cancelAnimationFrame(animationId);
    // Force snap to the target to avoid being stuck in a half-glitched state
    element.innerText = states[currentStateIndex];
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    stopCycle();
  } else {
    startCycle();
  }
});

// Initialize
startCycle();

// String Animation
let initialPath = `M 0 125 Q 650 125 1300 125`;
let finalPath = `M 0 125 Q 650 125 1300 125`;

const string = document.querySelector(".container");

string.addEventListener("mousemove", function (dets) {
  path = `M 0 125 Q ${dets.x} ${dets.y - 329} 1300 125`;
  console.log(dets.x, dets.y);
  gsap.to("svg path", {
    attr: { d: path },
    duration: 0.2,
    ease: "back.out",
  });
  console.log(dets.y);
});

string.addEventListener("mouseleave", (dets) => {
  gsap.to("svg path", {
    attr: { d: finalPath },
    duration: 2.5,
    ease: "elastic.out(1.5,0.2)",
  });
});

const hamberg = document.querySelector(".hamberger");
const path = document.querySelector("#hamburger-path");

// Define paths
const initialD = "M 3 5 Q 15 5 27 5 M 3 15 Q 15 15 27 15 M 3 25 Q 15 25 27 25";
const activeD = "M 3 5 Q 15 15 27 25 M 15 15 Q 15 15 15 15 M 3 25 Q 15 15 27 5";

// Create the timeline
const tl = gsap.timeline({ paused: true });

tl.to(path, {
  attr: { d: activeD },
  duration: 0.5,
  ease: "power2.inOut",
});

// Click interaction
let isClicked = false;
hamberg.addEventListener("click", () => {
  if (!isClicked) {
    tl.play();
  } else {
    tl.reverse();
  }
  isClicked = !isClicked;
});

const scrollbar = document.querySelector(".scrollbar");
const thumb = document.querySelector(".thumb");

function updateScrollbar() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;

  const trackHeight = scrollbar.clientHeight;

  // Thumb size
  let thumbHeight =
    (window.innerHeight / document.documentElement.scrollHeight) * trackHeight;

  // Prevent extremely small thumb
  thumbHeight = Math.max(thumbHeight, 60);

  thumb.style.height = `${thumbHeight}px`;

  // Thumb position
  const maxTop = trackHeight - thumbHeight;
  const progress = docHeight > 0 ? scrollTop / docHeight : 0;

  thumb.style.top = `${progress * maxTop}px`;
}

window.addEventListener("scroll", updateScrollbar, { passive: true });
window.addEventListener("resize", updateScrollbar);

updateScrollbar();
