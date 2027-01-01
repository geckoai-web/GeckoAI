// English / Traditional Chinese switch. English is the page source and the default.
// Translations live in i18n-zh.js as window.I18N_ZH = { "<English text>": "<Chinese HTML>" }.
// Keys are each text block's textContent with whitespace collapsed.
(() => {
  const SKIP = new Set(["SCRIPT", "STYLE", "PRE", "SVG", "VIDEO", "NOSCRIPT", "TEMPLATE", "DIALOG"]);
  const norm = (s) => s.replace(/\s+/g, " ").trim();

  // Topmost elements that hold their own text: each is translated as one block.
  const collect = (root = document.body) => {
    const out = [];
    const walk = (el) => {
      if (SKIP.has(el.tagName.toUpperCase()) || el.closest("[data-no-i18n]")) return;
      const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (ownText) { out.push(el); return; }
      [...el.children].forEach(walk);
    };
    [...root.children].forEach(walk);
    return out;
  };
  window.__i18nCollect = () => collect().map((el) => ({ key: norm(el.textContent), html: norm(el.innerHTML) }));

  const KEY = "lang";
  const saved = { title: document.title, html: new Map() };
  const apply = (lang) => {
    const zh = lang === "zh";
    const dict = window.I18N_ZH || {};
    window.__glossary?.clear();
    document.documentElement.lang = zh ? "zh-Hant" : "en";
    if (zh) {
      collect().forEach((el) => {
        const key = norm(el.textContent);
        if (!(key in dict)) return;
        if (!saved.html.has(el)) saved.html.set(el, el.innerHTML);
        el.innerHTML = dict[key];
      });
      document.title = dict[norm(saved.title)] || saved.title;
    } else {
      saved.html.forEach((html, el) => { el.innerHTML = html; });
      saved.html.clear();
      document.title = saved.title;
    }
    window.__glossary?.add(zh ? "zh" : "en");
    btn.textContent = zh ? "EN" : "中文";
    btn.setAttribute("aria-label", zh ? "Switch to English" : "切換為繁體中文");
    btn.title = btn.getAttribute("aria-label");
  };

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "lang-toggle";
  btn.setAttribute("data-no-i18n", "");
  const nav = document.querySelector("header.nav");
  if (nav) nav.insertBefore(btn, nav.querySelector(".btn-small"));
  btn.addEventListener("click", () => {
    const next = document.documentElement.lang === "zh-Hant" ? "en" : "zh";
    try { localStorage.setItem(KEY, next); } catch (e) {}
    apply(next);
  });

  let lang = "en";
  try { lang = localStorage.getItem(KEY) === "zh" ? "zh" : "en"; } catch (e) {}
  apply(lang);
})();
