// Shows one language: the one in the link (#tr, #en, #ru), otherwise the browser's. Without JavaScript all are shown.
const articles = [...document.querySelectorAll("article")];

function show() {
  const wanted = [location.hash.slice(1), ...navigator.languages.map((tag) => tag.slice(0, 2)), "en"];
  const id = wanted.find((code) => articles.some((article) => article.id === code));
  for (const article of articles) {
    article.hidden = article.id !== id;
    if (article.hidden) continue;
    document.title = article.dataset.title;
    document.documentElement.lang = id;
    document.querySelector(".brand b").textContent = article.dataset.app;
  }
  for (const link of document.querySelectorAll("nav a")) {
    if (link.hash === `#${id}`) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  scrollTo(0, 0);
}

addEventListener("hashchange", show);
show();
