/*
 * SHARED NAVIGATION / LEARNING NOTE
 * - Toggles the mobile menu and keeps aria-expanded in sync for accessibility.
 * - Closes the menu after a link click, outside click, Escape, or desktop resize.
 * - Hides the header while scrolling down and reveals it while scrolling up.
 */
/* Shared navigation: mobile menu and hide-on-scroll-down/show-on-scroll-up */
(() => {
    "use strict";
    const header = document.querySelector(".shared-site-header");
    const toggle = document.querySelector(".shared-menu-toggle");
    const nav = document.querySelector(".shared-navigation");
    if (!header) return;

    let lastScrollY = window.scrollY;
    let ticking = false;
    const threshold = 8;
    const revealNearTop = 80;

    function closeMenu() {
        if (!toggle || !nav) return;
        nav.classList.remove("home-navigation-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (toggle && nav) {
        toggle.addEventListener("click", () => {
            const isOpen = toggle.getAttribute("aria-expanded") === "true";
            nav.classList.toggle("home-navigation-open", !isOpen);
            toggle.setAttribute("aria-expanded", String(!isOpen));
            toggle.setAttribute(
                "aria-label",
                isOpen ? "Open navigation menu" : "Close navigation menu",
            );
            if (!isOpen) header.classList.remove("shared-header-hidden");
        });
        nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
        document.addEventListener("click", (event) => {
            if (!header.contains(event.target)) closeMenu();
        });
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
                closeMenu();
                toggle.focus();
            }
        });
        window.addEventListener("resize", () => {
            if (window.innerWidth > 1023) closeMenu();
        });
    }

    header.addEventListener("focusin", () => header.classList.remove("shared-header-hidden"));

    function updateHeader() {
        const currentY = Math.max(0, window.scrollY);
        const delta = currentY - lastScrollY;
        const menuOpen = toggle && toggle.getAttribute("aria-expanded") === "true";
        if (currentY <= revealNearTop || delta < -threshold || menuOpen) {
            header.classList.remove("shared-header-hidden");
        } else if (delta > threshold && currentY > revealNearTop) {
            header.classList.add("shared-header-hidden");
            closeMenu();
        }
        lastScrollY = currentY;
        ticking = false;
    }
    window.addEventListener(
        "scroll",
        () => {
            if (!ticking) {
                window.requestAnimationFrame(updateHeader);
                ticking = true;
            }
        },
        { passive: true },
    );
})();
