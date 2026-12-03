/* Serenity Spa page behaviour. Keep interactive logic here; page structure belongs in the matching HTML file. */
/* ========================================
   TWILIGHT HOTEL — SERENITY SPA
======================================== */

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Smooth-scroll on-page links when the target exists
    document.querySelectorAll('.serenity-spa-page a[href^="#"]').forEach((link) => {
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

    // Filter the treatment cards by category
    const filterButtons = document.querySelectorAll(".serenity-spa-filter");
    const treatmentCards = document.querySelectorAll(".serenity-spa-treatment-card");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedCategory = button.dataset.category || "all";

            filterButtons.forEach((filterButton) => {
                const isActive = filterButton === button;
                filterButton.classList.toggle("is-active", isActive);
                filterButton.setAttribute("aria-pressed", String(isActive));
            });

            treatmentCards.forEach((card) => {
                card.hidden =
                    selectedCategory !== "all" && card.dataset.category !== selectedCategory;
            });
        });
    });

    // Populate the enquiry field with the chosen treatment
    const treatmentInput = document.querySelector("#serenity-spa-treatment");
    const enquirySection = document.querySelector("#serenity-spa-enquiry");

    document.querySelectorAll(".serenity-spa-enquiry").forEach((button) => {
        button.addEventListener("click", () => {
            const treatmentName = button.dataset.treatment || "";
            if (treatmentInput) treatmentInput.value = treatmentName;
            if (enquirySection) {
                enquirySection.scrollIntoView({
                    behavior: reduceMotion ? "auto" : "smooth",
                    block: "start",
                });
                window.setTimeout(() => treatmentInput?.focus({ preventScroll: true }), 450);
            }
        });
    });
});
