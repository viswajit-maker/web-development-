const form = document.getElementById("registrationForm");
const formSection = document.getElementById("formSection");
const confirmationSection = document.getElementById("confirmationSection");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");

  let isValid = true;

  // Name validation
  if (name.value.trim() === "") {
    showError(name, "Name is required");
    isValid = false;
  } else {
    clearError(name);
  }

  // Email validation
  if (!validateEmail(email.value)) {
    showError(email, "Enter a valid email");
    isValid = false;
  } else {
    clearError(email);
  }

  // Phone validation
  if (!/^[0-9]{10}$/.test(phone.value)) {
    showError(phone, "Enter a 10-digit phone number");
    isValid = false;
  } else {
    clearError(phone);
  }

  if (isValid) {
    document.getElementById("confirmName").textContent = name.value;
    document.getElementById("confirmEmail").textContent = email.value;
    document.getElementById("confirmPhone").textContent = phone.value;

    formSection.style.display = "none";
    confirmationSection.style.display = "block";
  }
});

function showError(input, message) {
  input.nextElementSibling.textContent = message;
}

function clearError(input) {
  input.nextElementSibling.textContent = "";
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
