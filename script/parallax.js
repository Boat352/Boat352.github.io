const bg = document.querySelector(".bg");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let ticking = false;

function update() {
  const shift = Math.min(window.scrollY * 0.1, window.innerHeight * 0.2);
  bg.style.transform = `translateY(${-shift}px)`;
  ticking = false;
}

window.addEventListener("scroll", () => {
  if (reduceMotion.matches || ticking) return;
  ticking = true;
  requestAnimationFrame(update);
});