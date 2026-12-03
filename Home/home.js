/* Home page behaviour. Keep interactive logic here; page structure belongs in the matching HTML file. */
/* =========================================================
   TWILIGHT HOTEL — HOMEPAGE JAVASCRIPT
   File: home.js
========================================================= */

"use strict";

document.addEventListener("DOMContentLoaded", function () {
    /* =====================================================
       1. SELECT HOMEPAGE ELEMENTS
    ===================================================== */

    const homeBookingForm = document.getElementById("home-booking-form");
    const homeCheckIn = document.getElementById("home-check-in");
    const homeCheckOut = document.getElementById("home-check-out");
    const homeGuests = document.getElementById("home-guests");
    const homeRoomType = document.getElementById("home-room-type");
    const homeBookingFeedback = document.getElementById("home-booking-feedback");

    /* =====================================================
       2. BOOKING DATE RESTRICTIONS
    ===================================================== */

    function getHomeLocalDate() {
        const now = new Date();

        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    function setHomeDateRestrictions() {
        if (!homeCheckIn || !homeCheckOut) {
            return;
        }

        const today = getHomeLocalDate();

        // Prevent selecting a check-in date in the past.

        homeCheckIn.min = today;

        // Keep the check-out date at least one day after check-in.

        if (homeCheckIn.value) {
            const nextDay = new Date(homeCheckIn.value + "T12:00:00");

            nextDay.setDate(nextDay.getDate() + 1);

            const nextYear = nextDay.getFullYear();
            const nextMonth = String(nextDay.getMonth() + 1).padStart(2, "0");

            const nextDate = String(nextDay.getDate()).padStart(2, "0");

            const minimumCheckOut = `${nextYear}-${nextMonth}-${nextDate}`;

            homeCheckOut.min = minimumCheckOut;

            // Clear a checkout date that is no longer valid.

            if (homeCheckOut.value && homeCheckOut.value < minimumCheckOut) {
                homeCheckOut.value = "";
            }
        } else {
            homeCheckOut.min = today;
        }
    }

    if (homeCheckIn && homeCheckOut) {
        setHomeDateRestrictions();

        homeCheckIn.addEventListener("change", function () {
            setHomeDateRestrictions();
        });

        homeCheckOut.addEventListener("change", function () {
            if (
                homeCheckIn.value &&
                homeCheckOut.value &&
                homeCheckOut.value <= homeCheckIn.value
            ) {
                homeCheckOut.setCustomValidity("Check-out must be after check-in.");
            } else {
                homeCheckOut.setCustomValidity("");
            }
        });
    }

    /* =====================================================
       5. BOOKING FORM VALIDATION
    ===================================================== */

    function showHomeBookingFeedback(message, isError) {
        if (!homeBookingFeedback) {
            return;
        }

        homeBookingFeedback.textContent = message;

        homeBookingFeedback.style.color = isError ? "#F0A6A6" : "#D8B477";
    }

    if (homeBookingForm) {
        homeBookingForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!homeCheckIn || !homeCheckOut || !homeGuests || !homeRoomType) {
                showHomeBookingFeedback(
                    "The booking form could not be completed. Please try again.",
                    true,
                );

                return;
            }

            // Clear previous custom validation messages.

            homeCheckIn.setCustomValidity("");
            homeCheckOut.setCustomValidity("");

            const today = getHomeLocalDate();

            if (homeCheckIn.value < today) {
                homeCheckIn.setCustomValidity("Please select today or a future check-in date.");
            }

            if (homeCheckOut.value <= homeCheckIn.value) {
                homeCheckOut.setCustomValidity(
                    "Check-out must be at least one day after check-in.",
                );
            }

            // Ask the browser to display any validation errors.

            if (!homeBookingForm.checkValidity()) {
                homeBookingForm.reportValidity();

                showHomeBookingFeedback("Please check your dates and booking details.", true);

                return;
            }

            // Build the selected booking details.

            const bookingDetails = new URLSearchParams({
                checkin: homeCheckIn.value,

                checkout: homeCheckOut.value,

                guests: homeGuests.value,

                room: homeRoomType.value,
            });

            /*
             * PLACEHOLDER BOOKING HANDOFF
             *
             * This sends the selected values to the Stay page.
             * The destination page must be updated to read these
             * query parameters and display or process them.
             *
             * This does not check live room availability or
             * create a reservation.
             */

            const stayPage = new URL("../Stay/stay.html", window.location.href);

            stayPage.search = bookingDetails.toString();

            showHomeBookingFeedback(
                "Your dates are ready to carry forward. Live room availability is not connected yet; continue to the Stay page to make an enquiry.",
                false,
            );

            window.location.href = stayPage.href;
        });
    }

    /* =====================================================
       6. CLEAR BOOKING FEEDBACK WHEN DETAILS CHANGE
    ===================================================== */

    const homeBookingFields = [homeCheckIn, homeCheckOut, homeGuests, homeRoomType];

    homeBookingFields.forEach(function (field) {
        if (!field) {
            return;
        }

        field.addEventListener("change", function () {
            if (homeBookingFeedback) {
                homeBookingFeedback.textContent = "";
            }

            if (field === homeCheckIn || field === homeCheckOut) {
                homeCheckIn.setCustomValidity("");
                homeCheckOut.setCustomValidity("");
            }
        });
    });

    /* =====================================================
       7. SMOOTH SCROLL FOR HOMEPAGE ANCHOR LINKS
    ===================================================== */

    document.querySelectorAll('.home-page a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (!targetElement) {
                return;
            }

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                    ? "auto"
                    : "smooth",

                block: "start",
            });
        });
    });
});
