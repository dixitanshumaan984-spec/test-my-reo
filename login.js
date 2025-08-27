// login.js

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const usernameInput = document.getElementById("username");
  const phoneInput = document.getElementById("phone");
  const button = form.querySelector("button");

  // Input focus effect
  [usernameInput, phoneInput].forEach(input => {
    input.addEventListener("focus", () => {
      input.style.borderColor = "#1e3c72";
      input.style.boxShadow = "0 0 8px rgba(30,60,114,0.5)";
    });
    input.addEventListener("blur", () => {
      input.style.borderColor = "#ccc";
      input.style.boxShadow = "none";
    });
  });

  // Button hover animation
  button.addEventListener("mouseover", () => {
    button.style.transform = "scale(1.05)";
    button.style.boxShadow = "0 6px 14px rgba(42,82,152,0.4)";
  });
  button.addEventListener("mouseout", () => {
    button.style.transform = "scale(1)";
    button.style.boxShadow = "none";
  });

  // Form submission
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const phone = phoneInput.value.trim();

    // Basic validation
    if (username.length < 3) {
      alert("Name should be at least 3 characters.");
      return;
    }
    if (!/^[0-9]{10}$/.test(phone)) {
      alert("Enter a valid 10-digit phone number.");
      return;
    }

    // Success effect before redirect
    button.innerText = "Logging in...";
    button.disabled = true;
    button.style.background = "#1e3c72";

    setTimeout(() => {
      alert(`Welcome to Engineers Learners, ${username}!`);
      window.location.href = "index.html";
    }, 1200);
  });
});
