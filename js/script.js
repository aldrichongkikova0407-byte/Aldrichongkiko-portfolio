// Simple accessible navigation: show one content panel at a time.
const navButtons = document.querySelectorAll(".nav-link");
const panels = document.querySelectorAll(".content-panel");

function showPanel(panelName) {
  navButtons.forEach((button) => {
    const isActive = button.dataset.panel === panelName;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });

  panels.forEach((panel) => {
    const isActive = panel.dataset.content === panelName;
    panel.hidden = !isActive;
    panel.classList.toggle("is-visible", isActive);
  });
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => showPanel(button.dataset.panel));
});

// Keep the footer year current.
const yearElement = document.getElementById("current-year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
