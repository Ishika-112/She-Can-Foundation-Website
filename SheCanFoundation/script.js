
const form = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event) {

  event.preventDefault();

  let isValid = true;

  // Clear previous messages
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  // Name Validation
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Please enter your name";
    isValid = false;
  }

  // Email Validation
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (emailInput.value.trim() === "") {
    emailError.textContent = "Please enter your email";
    isValid = false;

  } else if (!emailInput.value.match(emailPattern)) {
    emailError.textContent = "Please enter a valid email";
    isValid = false;
  }

  // Message Validation
  if (messageInput.value.trim() === "") {
    messageError.textContent = "Please enter your message";
    isValid = false;
  }

  // Success Message
  if (isValid) {

    successMessage.textContent =
      "Form Submitted Successfully!";

    form.reset();
  }

});
