// Get the parts of the page we need to work with
const card           = document.getElementById("card");
const successMessage = document.getElementById("success-message");
const emailInput     = document.getElementById("email");
const errorMessage   = document.getElementById("error-message");
const userEmail      = document.getElementById("user-email");
const subscribeBtn   = document.querySelector(".subscribe-button");
const dismissBtn     = document.querySelector(".dismiss-button");

// Checks the shape of an email: something@something.something
function isValidEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}

function showError(text) {
  errorMessage.textContent = text;
  emailInput.classList.add("input-error");
}

function clearError() {
  errorMessage.textContent = "";
  emailInput.classList.remove("input-error");
}

function handleSubmit() {
  const email = emailInput.value.trim();

  if (email === "") {
    showError("Email address is required");
    return;
  }

  if (!isValidEmail(email)) {
    showError("Valid email required");
    return;
  }

  // The email is fine: show the user's email in the success message
  clearError();
  userEmail.textContent = email;
  card.classList.add("hidden");
  successMessage.classList.remove("hidden");
}

function handleDismiss() {
  successMessage.classList.add("hidden");
  card.classList.remove("hidden");
  emailInput.value = "";
}

// Events
subscribeBtn.addEventListener("click", handleSubmit);
emailInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") handleSubmit();
});
emailInput.addEventListener("input", clearError);
dismissBtn.addEventListener("click", handleDismiss);
