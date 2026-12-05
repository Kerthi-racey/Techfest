// Switch between light and dark mode
const themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
});

// Show a message when someone registers
const registerForm = document.getElementById("registerForm");
const formResult = document.getElementById("formResult");

registerForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading
  const name = document.getElementById("name").value;
  const chosenEvent = document.getElementById("event").value;
  formResult.textContent =
    "Thank you, " + name + "! You chose " + chosenEvent + ". (Demo only: nothing is saved.)";
  registerForm.reset();
});
