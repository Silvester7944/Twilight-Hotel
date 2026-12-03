/* SHARED FOOTER: Updates the displayed copyright year. */
/* Shared footer enhancements */
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".home-current-year").forEach((node) => {
        node.textContent = String(new Date().getFullYear());
    });
});
