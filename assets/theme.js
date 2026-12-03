(() => {
  const storageKey = "academic-site-theme";
  const themes = ["light", "dark", "tan"];
  let theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

  try {
    const savedTheme = window.localStorage.getItem(storageKey);
    if (themes.includes(savedTheme)) {
      theme = savedTheme;
    }
  } catch {
    // The theme can still be changed when browser storage is unavailable.
  }

  document.documentElement.dataset.theme = theme;

  document.addEventListener("DOMContentLoaded", () => {
    const picker = document.querySelector(".theme-picker");
    const buttons = picker.querySelectorAll("button[data-theme]");

    function updateButtons() {
      for (const button of buttons) {
        button.setAttribute("aria-pressed", String(button.dataset.theme === theme));
      }
    }

    updateButtons();
    picker.hidden = false;

    for (const button of buttons) {
      button.addEventListener("click", () => {
        theme = button.dataset.theme;
        document.documentElement.dataset.theme = theme;
        updateButtons();

        try {
          window.localStorage.setItem(storageKey, theme);
        } catch {
          // Keep the current page themed even if the choice cannot be saved.
        }
      });
    }
  });
})();
