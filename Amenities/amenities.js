/* Amenities page behaviour. Keep interactive logic here; page structure belongs in the matching HTML file. */
/* =========================================================
   TWILIGHT HOTEL — AMENITIES PAGE
   File: amenities.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =====================================================
       1. SMOOTH SCROLLING
    ===================================================== */

    const internalLinks = document.querySelectorAll('.amenities-page a[href^="#"]');

    internalLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                        ? "auto"
                        : "smooth",
                    block: "start",
                });
            }
        });
    });

    /* =====================================================
       2. IMAGE FALLBACK
       Hide images that fail to load.
    ===================================================== */

    const pageImages = document.querySelectorAll(".amenities-page img");

    pageImages.forEach((image) => {
        image.addEventListener("error", () => {
            image.classList.add("amenities-image-unavailable");
        });
    });
});
