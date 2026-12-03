/* Skyline Experiences page behaviour. Keep interactive logic here; page structure belongs in the matching HTML file. */
/* Twilight Hotel — Skyline Experiences page interactions */
document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll('.skylineexperiences-page a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            if (!targetId || targetId === "#") return;
            const target = document.querySelector(targetId);
            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: reduceMotion ? "auto" : "smooth",
                    block: "start",
                });
            }
        });
    });
});
