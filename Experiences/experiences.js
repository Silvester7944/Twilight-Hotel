/* Experiences page behaviour. Keep interactive logic here; page structure belongs in the matching HTML file. */
/* =========================================
   TWILIGHT HOTEL — EXPERIENCES PAGE
   JavaScript functionality
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // -----------------------------------------
    // SMOOTH SCROLL FOR SAME-PAGE LINKS
    // -----------------------------------------

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll('.experiences-page a[href^="#"]').forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                event.preventDefault();
                targetElement.scrollIntoView({
                    behavior: reduceMotion ? "auto" : "smooth",
                    block: "start",
                });
            }
        });
    });
});
