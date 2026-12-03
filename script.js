const form = document.getElementById("response");
const status = document.getElementById("status");
const bg = document.querySelector(".bg");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let ticking = false;

//form
function writeStatus(message) {
  status.textContent = message;
  status.classList.add("show");
  try{clearTimeout(statusTimer);}
  catch{}
  statusTimer = setTimeout(() => {
    status.classList.remove("show");
  }, 3000);
}
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  writeStatus("Sending...");
  try {
    await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      mode: "no-cors"
    });
    writeStatus("Thanks, your message was sent!");
    form.reset();
  } catch (error) {
    writeStatus("Something went wrong. Please try again.");
  }
});

//parallax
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

