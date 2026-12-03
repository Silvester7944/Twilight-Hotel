/* Our Story page behaviour. Keep interactive logic here; page structure belongs in the matching HTML file. */
/* =========================================
   TWILIGHT HOTEL — OUR STORY PAGE
   File: our-story.js
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // -----------------------------------------
    // Smooth In-Page Navigation
    // -----------------------------------------

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.querySelectorAll('.our-story-page a[href^="#"]').forEach((link) => {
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

                if (history.replaceState) {
                    history.replaceState(null, "", targetId);
                }
            }
        });
    });
});
