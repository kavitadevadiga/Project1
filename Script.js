
// Background color switcher
const shades = ["#17152c", "#10232d", "#25182a", "#16251f", "#201c35"];
let shade = 0;

document.getElementById("colorButton").addEventListener("click", () => {
  document.body.style.backgroundColor = shades[shade];
  document.getElementById("colorResult").textContent =
    "Background updated! Keep exploring.";
  shade = (shade + 1) % shades.length;
});

// Public REST API demonstration
document.getElementById("apiButton").addEventListener("click", async () => {
  const box = document.getElementById("apiResult");
  box.textContent = "Loading sample data...";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");
    if (!response.ok) {
      throw new Error("Could not load data. Please try again.");
    }

    const post = await response.json();
    const title = document.createElement("strong");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.textContent = post.body;

    box.replaceChildren(title, body);
  } catch (error) {
    box.textContent = error.message;
  }
});

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const errors = {
    name: name.length >= 2 ? "" : "Please enter at least 2 characters.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? "" : "Please enter a valid email.",
    message: message.length >= 10 ? "" : "Please write at least 10 characters."
  };

  Object.keys(errors).forEach((key) => {
    document.getElementById(key + "Error").textContent = errors[key];
  });

  const success = document.getElementById("success");
  if (Object.values(errors).every((value) => !value)) {
    success.textContent = "Your details passed the form validation!";
    event.target.reset();
  } else {
    success.textContent = "";
  }
});
