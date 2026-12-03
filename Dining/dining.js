/* Dining page behaviour. Keep interactive logic here; page structure belongs in the matching HTML file. */
/* =========================================================
   TWILIGHT HOTEL — DINING PAGE
   File: dining.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================================
       1. DINING SECTION NAVIGATION
    ===================================================== */

    const diningSectionLinks = document.querySelectorAll('.dining-page a[href^="#"]');

    diningSectionLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetSection = document.querySelector(targetId);
            if (!targetSection) {
                return;
            }

            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "auto"
                    : "smooth",
                block: "start",
            });

            if (window.location.hash !== targetId) {
                history.pushState(null, "", targetId);
            }
        });
    });

    /* =====================================================
       2. IMAGE LOADING FALLBACK
    ===================================================== */

    const diningImages = document.querySelectorAll(".dining-page img");

    diningImages.forEach((image) => {
        image.addEventListener("error", () => {
            if (image.dataset.fallbackAttempted === "true") {
                return;
            }
            image.dataset.fallbackAttempted = "true";
            image.classList.add("dining-image-unavailable");
        });
    });
});
