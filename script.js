const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  message.textContent =
    "Dzięki! To jest wersja demonstracyjna formularza.";

  form.reset();
});