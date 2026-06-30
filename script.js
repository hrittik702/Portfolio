const lenis = new Lenis();
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
// smooth scroll function
requestAnimationFrame(raf);

gsap.from("header i,.nav-right>a,header h1 , .nav-links a, .phone", {
  y: 10,
  opacity: 0,
  delay: 0.2,
  stagger: 0.001,
});

gsap.to("#mail-overlay", {
  padding: 2,
  opacity: 0,
});

gsap.from(".upper h1, .image img", {
  y: 10,
  opacity: 0,
  delay: 0.4,
  stagger: 0.001,
});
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
