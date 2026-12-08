// The only script on the site: opens the Pagefind search pop-up.
// Shortcut: Control+K (Windows/Linux) or Command+K (Mac). Escape closes it.
(function () {
  let ui;
  function dialog() { return document.querySelector(".search-modal"); }
  function open() {
    const d = dialog();
    if (!d) return;
    if (!ui && window.PagefindUI) {
      ui = new PagefindUI({ element: "#search", showSubResults: true, showImages: false, resetStyles: false });
    }
    if (!d.open) d.showModal();
    setTimeout(() => { const i = d.querySelector("input"); if (i) { i.focus(); i.select(); } }, 30);
  }
  // Capture phase so the shortcut works even while typing in a field,
  // and before the browser's own Ctrl+K / Cmd+K action.
  window.addEventListener("keydown", (e) => {
    const k = (e.key || "").toLowerCase();
    if (k === "k" && (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      const d = dialog();
      if (d && d.open) d.close(); else open();
    }
  }, { capture: true });
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-search-open]")) open();
    const d = dialog();
    if (d && e.target === d) d.close(); // click on the dimmed backdrop closes it
  });
})();
