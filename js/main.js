const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  });
});

document.querySelectorAll(".accordion button").forEach((button) => {
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    const panel = button.nextElementSibling;
    button.setAttribute("aria-expanded", String(!expanded));
    panel.hidden = expanded;
  });
});

const form = document.querySelector("#contact-form");
const error = document.querySelector("#form-error");
const success = document.querySelector("#form-success");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  error.hidden = true;
  success.hidden = true;

  const data = new FormData(form);
  const first = String(data.get("first") || "").trim();
  const last = String(data.get("last") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!first || !last || !email || !message) {
    error.textContent = "Dit veld is vereist.";
    error.hidden = false;
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    error.textContent = "Vul een geldig e-mailadres in.";
    error.hidden = false;
    return;
  }

  const body = `Name: ${first} ${last}\nEmail: ${email}\n\n${message}`;
  const mailto = `mailto:info@tarsi.be?subject=${encodeURIComponent("Message from the Tarsi website")}&body=${encodeURIComponent(body)}`;
  success.hidden = false;
  window.location.href = mailto;
});
