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

// ⚡ Dynamic equal-length states (7 letters each)
const states = ["FRONT-END", "DEVELOPER"];
let currentStateIndex = 0;

// 🔤 Clean glyphs pool containing ONLY alphabet letters
const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

function triggerGlitchTransition() {
  const currentWord = states[currentStateIndex];
  currentStateIndex = (currentStateIndex + 1) % states.length;
  const targetWord = states[currentStateIndex];

  const wordLength = targetWord.length;
  let iterations = 0;

  const interval = setInterval(() => {
    element.innerText = currentWord
      .split("")
      .map((letter, index) => {
        // 1. If the animation pass has cleared this index, lock the final new character
        if (index < Math.floor(iterations)) {
          return targetWord[index];
        }

        // 2. The exact single character currently under the glitch effect
        if (index === Math.floor(iterations)) {
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        }

        // 3. Otherwise, hold onto the old character until its turn comes
        return letter;
      })
      .join("");

    // Stop processing when the index pointer reaches the end of the word
    if (iterations >= wordLength) {
      clearInterval(interval);
      element.innerText = targetWord;
    }

    // ⏱️ Speed setting: increments by 1 slot every few frames
    iterations += 0.25;
  }, 40);
}

// Seamless 6-second loop intervals
setTimeout(triggerGlitchTransition, 6000);
setInterval(triggerGlitchTransition, 6000);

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
