// Update footer year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// Handle contact form submission
const form = document.getElementById("contactForm");
const response = document.getElementById("formResponse");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  // Get values
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  // Fake success message
  response.textContent = `Thank you, ${name}! I’ll reply to ${email} soon.`;
  response.style.color = "green";

  form.reset();
});