// Handle form submission
const regForm = document.querySelector(
  'form[aria-label="Electronic device recycling registration form"]'
);

regForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Registration submitted. Thank you for contributing to responsible recycling!");
  regForm.reset();
});

// Handle newsletter subscription
const subscribeForm = document.getElementById("subscribeForm");

subscribeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const emailInput = subscribeForm.querySelector('input[type="email"]');
  alert("Subscribed with " + emailInput.value + ". Thank you for staying updated!");
  subscribeForm.reset();
});
