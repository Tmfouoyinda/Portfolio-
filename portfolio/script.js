
const navLinks = document.querySelector(".nav-links");
const btn = document.querySelector(".btn");
const btnSecondary = document.querySelector(".btn-secondary");





setInterval(changeBackgroundColor, 1000); 


btn.addEventListener("click", () => {
  document.querySelector("#projets").scrollIntoView({ behavior: "smooth" });
});

btnSecondary.addEventListener("click", () => {
  document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
});



