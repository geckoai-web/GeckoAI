// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Active nav link
const navLinks = [...document.querySelectorAll('.nav nav a[href^="#"]')];
const targets = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const syncNav = () => {
  const y = window.scrollY + window.innerHeight * 0.3;
  let current = null;
  targets.forEach((t) => { if (t.getBoundingClientRect().top + window.scrollY <= y) current = t.id; });
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
};
window.addEventListener("scroll", syncNav, { passive: true });
syncNav();

// Dashboard pins <-> legend
const pins = document.querySelectorAll(".pin");
const items = document.querySelectorAll(".pin-list li");
const setPin = (i) => {
  pins.forEach((p) => p.classList.toggle("on", p.dataset.pin === i));
  items.forEach((li) => li.classList.toggle("on", li.dataset.pin === i));
};
[...pins, ...items].forEach((el) => {
  el.addEventListener("mouseenter", () => setPin(el.dataset.pin));
  el.addEventListener("mouseleave", () => setPin(null));
  el.addEventListener("focus", () => setPin(el.dataset.pin));
  el.addEventListener("click", (e) => { e.stopPropagation(); setPin(el.dataset.pin); });
});

// Lightbox
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector("img");
const lbCap = lb.querySelector("p");
document.querySelectorAll(".zoomable").forEach((el) => {
  el.addEventListener("click", (e) => {
    if (e.target.closest(".pin")) return;
    const img = el.querySelector("img");
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    const cap = el.querySelector("figcaption, span");
    lbCap.textContent = cap ? cap.textContent.trim() : img.alt;
    lb.showModal();
  });
});
lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
lb.addEventListener("close", () => { lbImg.src = ""; });
