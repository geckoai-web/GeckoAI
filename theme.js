// Light / dark theme switch. Dark is the default; the choice is shared by every page.
// The <head> of each page sets data-theme early to avoid a flash; this adds the button.
(() => {
  const root = document.documentElement;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "theme-toggle";
  btn.setAttribute("data-no-i18n", "");
  const sync = () => {
    const light = root.dataset.theme === "light";
    btn.textContent = light ? "☾" : "☀";
    const label = light ? "Dark theme · 暗色主題" : "Light theme · 亮色主題";
    btn.setAttribute("aria-label", label);
    btn.title = label;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", light ? "#e2e7dc" : "#07110f");
  };
  btn.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    if (next === "light") root.dataset.theme = "light"; else delete root.dataset.theme;
    try { localStorage.setItem("theme", next); } catch (e) {}
    sync();
  });
  const nav = document.querySelector("header.nav");
  if (nav) nav.insertBefore(btn, nav.querySelector(".lang-toggle, .btn-small"));
  sync();
})();
