const hamburger = document.querySelector("#hamburger");
const nav = document.querySelector(".nav");

hamburger.addEventListener("click", () => {
  nav.classList.toggle("show");

  if (nav.classList.contains("show")) {
    hamburger.textContent = "✕";
  } else {
    hamburger.textContent = "☰";
  }
});
