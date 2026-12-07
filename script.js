// 1. Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Check the contact form
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formStatus.textContent = "Please fill in your name, email, and message.";
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    formStatus.textContent = "Please enter a valid email address.";
    return;
  }

  formStatus.textContent = "Thanks, " + name + "! Your message is ready to send.";
  form.reset();
});