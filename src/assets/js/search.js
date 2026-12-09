const dialog = document.querySelector(".search-modal");
const searchButton = document.querySelector("[data-search-open]");
const searchStatus = dialog.querySelector(".search-status");
let searchReady;

async function loadSearch() {
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "/pagefind/pagefind-ui.css";

  const script = document.createElement("script");
  script.src = "/pagefind/pagefind-ui.js";

  const loaded = [css, script].map((asset) => new Promise((resolve, reject) => {
    asset.addEventListener("load", resolve, { once: true });
    asset.addEventListener("error", reject, { once: true });
    document.head.append(asset);
  }));

  try {
    await Promise.all(loaded);
    new window.PagefindUI({ element: "#search", showSubResults: true, showImages: false, resetStyles: false });
    const results = dialog.querySelector("#search");
    const announcement = dialog.querySelector("#search-results-status");
    new MutationObserver(() => {
      const message = results.querySelector(".pagefind-ui__message")?.textContent || "";
      if (announcement.textContent !== message) announcement.textContent = message;
    }).observe(results, { childList: true, characterData: true, subtree: true });
  } catch (error) {
    css.remove();
    script.remove();
    searchReady = undefined;
    throw error;
  }
}

async function openSearch() {
  if (dialog.open) return;
  dialog.showModal();
  const close = dialog.querySelector(".close");

  if (!searchReady) {
    searchStatus.textContent = "Loading search…";
    searchReady = loadSearch();
  }
  try {
    await searchReady;
    searchStatus.textContent = "";
    if (dialog.open && document.activeElement === close) {
      const input = dialog.querySelector("input");
      input.focus();
      input.select();
    }
  } catch {
    searchStatus.textContent = "Search could not load. Close this window and try again.";
  }
}

searchButton.hidden = false;
searchButton.addEventListener("click", openSearch);
dialog.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
window.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey) ||
      event.altKey || event.shiftKey) return;
  event.preventDefault();
  if (dialog.open) dialog.close();
  else openSearch();
});
