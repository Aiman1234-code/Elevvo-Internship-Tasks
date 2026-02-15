const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let isValid = true;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  clearErrors();

  if (name.value.trim() === "") {
    showError(name, "Full name is required");
    isValid = false;
  }

  if (email.value.trim() === "") {
    showError(email, "Email is required");
    isValid = false;
  } else if (!email.value.match(emailPattern)) {
    showError(email, "Enter a valid email");
    isValid = false;
  }

  if (subject.value.trim() === "") {
    showError(subject, "Subject is required");
    isValid = false;
  }

  if (message.value.trim() === "") {
    showError(message, "Message cannot be empty");
    isValid = false;
  }

  if (isValid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});

function showError(input, message) {
  const error = input.parentElement.querySelector(".error");
  error.innerText = message;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(error => {
    error.innerText = "";
  });
}
