/* Stay page behaviour. Keep interactive logic here; page structure belongs in the matching HTML file. */
// =====================================================
// TWILIGHT HOTEL — STAY PAGE
// File: stay.js
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    // -------------------------------------------------
    // 1. SELECT PAGE ELEMENTS
    // -------------------------------------------------

    const stayAvailabilityForm = document.getElementById("stay-availability-form");
    const stayArrivalInput = document.getElementById("stay-arrival-date");
    const stayDepartureInput = document.getElementById("stay-departure-date");
    const stayGuestSelect = document.getElementById("stay-guest-count");
    const stayAvailabilityFeedback = document.getElementById("stay-availability-feedback");

    const stayExploreButton = document.querySelector(".stay-hero-action");
    const stayRoomCollection = document.querySelector(".stay-room-collection");
    const stayRoomLinks = document.querySelectorAll(
        ".stay-room-details-link, .stay-room-image-link",
    );

    const roomLabels = {
        deluxe: "Deluxe Room",
        executive: "Executive Room",
        "junior-suite": "Junior Suite",
        "signature-suite": "Signature Suite",
    };

    // -------------------------------------------------
    // 2. EXPLORE ROOMS BUTTON
    // -------------------------------------------------

    if (stayExploreButton && stayRoomCollection) {
        stayExploreButton.addEventListener("click", (stayEvent) => {
            const stayTarget = stayExploreButton.getAttribute("href");

            if (stayTarget && stayTarget.startsWith("#") && stayTarget.length > 1) {
                const stayDestination = document.querySelector(stayTarget);
                if (stayDestination) {
                    stayEvent.preventDefault();
                    stayDestination.scrollIntoView({
                        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                            ? "auto"
                            : "smooth",
                        block: "start",
                    });
                }
            } else if (stayTarget === "#") {
                stayEvent.preventDefault();
                stayRoomCollection.scrollIntoView({
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                        ? "auto"
                        : "smooth",
                    block: "start",
                });
            }
        });
    }

    // -------------------------------------------------
    // 3. DATE VALIDATION & FORMAT HELPERS
    // -------------------------------------------------

    function stayGetToday() {
        const stayNow = new Date();
        const stayYear = stayNow.getFullYear();
        const stayMonth = String(stayNow.getMonth() + 1).padStart(2, "0");
        const stayDay = String(stayNow.getDate()).padStart(2, "0");
        return `${stayYear}-${stayMonth}-${stayDay}`;
    }

    function stayAddDays(stayDateString, stayNumberOfDays) {
        const stayDate = new Date(`${stayDateString}T12:00:00`);
        stayDate.setDate(stayDate.getDate() + stayNumberOfDays);
        const stayYear = stayDate.getFullYear();
        const stayMonth = String(stayDate.getMonth() + 1).padStart(2, "0");
        const stayDay = String(stayDate.getDate()).padStart(2, "0");
        return `${stayYear}-${stayMonth}-${stayDay}`;
    }

    function stayFormatDate(dateString) {
        const parsed = new Date(`${dateString}T12:00:00`);
        return new Intl.DateTimeFormat("en", {
            day: "numeric",
            month: "short",
            year: "numeric",
        }).format(parsed);
    }

    function stayUpdateDepartureMinimum() {
        if (!stayArrivalInput || !stayDepartureInput) {
            return;
        }

        const stayMinimumDeparture = stayArrivalInput.value
            ? stayAddDays(stayArrivalInput.value, 1)
            : stayAddDays(stayGetToday(), 1);

        stayDepartureInput.min = stayMinimumDeparture;

        if (stayDepartureInput.value && stayDepartureInput.value < stayMinimumDeparture) {
            stayDepartureInput.value = "";
        }
    }

    function staySyncRoomEnquiryLinks() {
        const arrival = stayArrivalInput ? stayArrivalInput.value : "";
        const departure = stayDepartureInput ? stayDepartureInput.value : "";
        const guests = stayGuestSelect ? stayGuestSelect.value : "";

        stayRoomLinks.forEach((link) => {
            const rawHref = link.getAttribute("href");
            if (!rawHref || rawHref === "#") return;
            const url = new URL(rawHref, window.location.href);
            if (arrival) {
                url.searchParams.set("checkin", arrival);
            } else {
                url.searchParams.delete("checkin");
            }
            if (departure) {
                url.searchParams.set("checkout", departure);
            } else {
                url.searchParams.delete("checkout");
            }
            if (guests) {
                url.searchParams.set("guests", guests);
            }
            link.setAttribute("href", `${url.pathname}${url.search}${url.hash}`);
        });
    }

    // -------------------------------------------------
    // 4. INITIALISE DATE INPUTS & HOME HANDOFF PARAMS
    // -------------------------------------------------

    if (stayArrivalInput && stayDepartureInput) {
        const today = stayGetToday();
        stayArrivalInput.min = today;
        stayUpdateDepartureMinimum();

        const params = new URLSearchParams(window.location.search);
        const paramCheckIn = params.get("checkin");
        const paramCheckOut = params.get("checkout");
        const paramGuests = params.get("guests");
        const paramRoom = params.get("room");

        const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

        if (paramCheckIn && isoDatePattern.test(paramCheckIn) && paramCheckIn >= today) {
            stayArrivalInput.value = paramCheckIn;
            stayUpdateDepartureMinimum();
        }

        if (
            paramCheckOut &&
            isoDatePattern.test(paramCheckOut) &&
            (!stayArrivalInput.value || paramCheckOut > stayArrivalInput.value)
        ) {
            stayDepartureInput.value = paramCheckOut;
        }

        if (paramGuests && stayGuestSelect) {
            const optionExists = Array.from(stayGuestSelect.options).some(
                (opt) => opt.value === paramGuests,
            );
            if (optionExists) {
                stayGuestSelect.value = paramGuests;
            }
        }

        if (stayAvailabilityFeedback && (paramCheckIn || paramCheckOut || paramRoom)) {
            const parts = [];
            if (stayArrivalInput.value && stayDepartureInput.value) {
                parts.push(
                    `${stayFormatDate(stayArrivalInput.value)} to ${stayFormatDate(stayDepartureInput.value)}`,
                );
            }
            if (stayGuestSelect && stayGuestSelect.value) {
                const count = Number(stayGuestSelect.value);
                parts.push(`${count} ${count === 1 ? "guest" : "guests"}`);
            }
            if (paramRoom && roomLabels[paramRoom]) {
                parts.push(roomLabels[paramRoom]);
            }
            if (parts.length > 0) {
                stayAvailabilityFeedback.textContent =
                    `Carried forward from your search: ${parts.join(", ")}. ` +
                    "Live room availability is not connected yet; select a room below to make an enquiry.";
            }
        }

        staySyncRoomEnquiryLinks();

        stayArrivalInput.addEventListener("change", () => {
            stayUpdateDepartureMinimum();
            staySyncRoomEnquiryLinks();
            if (stayAvailabilityFeedback) {
                stayAvailabilityFeedback.textContent = "";
            }
        });

        stayDepartureInput.addEventListener("change", () => {
            staySyncRoomEnquiryLinks();
            if (stayAvailabilityFeedback) {
                stayAvailabilityFeedback.textContent = "";
            }
        });
    }

    // -------------------------------------------------
    // 5. AVAILABILITY FORM
    // -------------------------------------------------

    if (stayAvailabilityForm) {
        stayAvailabilityForm.addEventListener("submit", (stayEvent) => {
            stayEvent.preventDefault();

            if (
                !stayArrivalInput ||
                !stayDepartureInput ||
                !stayGuestSelect ||
                !stayAvailabilityFeedback
            ) {
                return;
            }

            const stayArrival = stayArrivalInput.value;
            const stayDeparture = stayDepartureInput.value;
            const stayGuests = Number(stayGuestSelect.value);

            if (!stayArrival || !stayDeparture || !stayGuests) {
                stayAvailabilityFeedback.textContent =
                    "Please select your arrival, departure and guest details.";
                return;
            }

            if (stayArrival < stayGetToday()) {
                stayAvailabilityFeedback.textContent =
                    "Please select an arrival date that is today or later.";
                stayArrivalInput.focus();
                return;
            }

            if (stayDeparture <= stayArrival) {
                stayAvailabilityFeedback.textContent =
                    "Your departure date must be after your arrival date.";
                stayDepartureInput.focus();
                return;
            }

            staySyncRoomEnquiryLinks();

            stayAvailabilityFeedback.textContent =
                `Your search details: ${stayFormatDate(stayArrival)} to ` +
                `${stayFormatDate(stayDeparture)}, ${stayGuests} ` +
                `${stayGuests === 1 ? "guest" : "guests"}. ` +
                "Live room availability is not connected yet; select a room below to enquire.";
        });
    }

    // -------------------------------------------------
    // 6. CLEAR AVAILABILITY FEEDBACK WHEN GUESTS CHANGE
    // -------------------------------------------------

    if (stayGuestSelect) {
        stayGuestSelect.addEventListener("change", () => {
            staySyncRoomEnquiryLinks();
            if (stayAvailabilityFeedback) {
                stayAvailabilityFeedback.textContent = "";
            }
        });
    }

    // -------------------------------------------------
    // 7. ROOM DETAIL LINK VALIDATION
    // -------------------------------------------------

    document.querySelectorAll(".stay-room-details-link").forEach((stayLink) => {
        stayLink.addEventListener("click", (stayEvent) => {
            const stayDestination = stayLink.getAttribute("href");
            if (!stayDestination || stayDestination === "#") {
                stayEvent.preventDefault();
                if (stayAvailabilityFeedback) {
                    stayAvailabilityFeedback.textContent =
                        "The room details page has not been connected yet.";
                }
            }
        });
    });
});
