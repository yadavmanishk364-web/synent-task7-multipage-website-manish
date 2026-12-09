// Mobile menu toggle
const toggle = document.getElementById("menu-toggle");
const links = document.getElementById("nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
}

// Contact form validation (front-end only, no data is sent anywhere)
const form = document.getElementById("contact-form");
if (form) {
  const setError = (id, msg) => {
    document.querySelector(`.err[data-for="${id}"]`).textContent = msg;
  };
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const status = document.getElementById("form-status");
    let valid = true;

    setError("name", ""); setError("email", ""); setError("message", "");
    status.textContent = ""; status.classList.remove("ok");

    if (name.length < 2) { setError("name", "Please enter your name."); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError("email", "Please enter a valid email."); valid = false; }
    if (message.length < 10) { setError("message", "Message must be at least 10 characters."); valid = false; }

    if (valid) {
      status.textContent = "Thank you, " + name + "! Your message has been recorded (demo form).";
      status.classList.add("ok");
      form.reset();
    }
  });
}

/* Dark mode toggle */
document.addEventListener('DOMContentLoaded', function () {
  var root = document.documentElement;
  if (localStorage.getItem('theme') === 'dark') root.setAttribute('data-theme', 'dark');
  var nav = document.querySelector('.nav-bar');
  if (!nav) return;
  var btn = document.createElement('button');
  btn.id = 'theme-toggle';
  btn.type = 'button';
  function label() {
    btn.textContent = root.getAttribute('data-theme') === 'dark' ? 'Light' : 'Dark';
  }
  label();
  btn.addEventListener('click', function () {
    if (root.getAttribute('data-theme') === 'dark') {
      root.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      root.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
    label();
  });
  nav.appendChild(btn);
});

/* Scroll animation */
document.addEventListener('DOMContentLoaded', function () {
  if (!('IntersectionObserver' in window)) return;
  var items = document.querySelectorAll('[class*="card"], h2');
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  items.forEach(function (el) {
    el.classList.add('reveal');
    obs.observe(el);
  });
});
