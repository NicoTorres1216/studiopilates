const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const scheduleButtons = document.querySelectorAll(".schedule-item");
const contactForm = document.querySelector(".contact-form");
const formMessage = document.querySelector(".form-message");
const scheduleMessage = document.querySelector(".schedule-message");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }
});

scheduleButtons.forEach((button) => {
  button.addEventListener("click", () => {
    scheduleButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const day = button.querySelector("span").textContent;
    const time = button.querySelector("strong").textContent;
    scheduleMessage.textContent = `Dia seleccionado: ${day}, horarios ${time}.`;
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const className = formData.get("class");

  formMessage.textContent = `${name}, recibimos tu solicitud para ${className}.`;
  contactForm.reset();
});
