/* Contact page behaviour. Keep interactive logic here; page structure belongs in the matching HTML file. */

/* =========================================================
   TWILIGHT HOTEL — CONTACT PAGE
   File: contact.js
   Design: Midnight Elegance
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
    // =====================================================
    // 1. SMOOTH IN-PAGE NAVIGATION
    // =====================================================

    const contactInternalLinks = document.querySelectorAll('.contact-page a[href^="#"]');

    contactInternalLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");

            // Ignore empty and placeholder social-media links.
            if (
                !targetId ||
                targetId === "#" ||
                targetId === "#instagram" ||
                targetId === "#facebook" ||
                targetId === "#linkedin" ||
                targetId === "#youtube"
            ) {
                return;
            }

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                event.preventDefault();

                const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

                targetElement.scrollIntoView({
                    behavior: reduceMotion ? "auto" : "smooth",
                    block: "start",
                });

                // Keep the URL in sync with the selected section.
                if (history.replaceState) {
                    history.replaceState(null, "", targetId);
                }
            }
        });
    });

    // =====================================================
    // 3. CONTACT FORM REFERENCES
    // =====================================================

    const contactForm = document.querySelector("#contact-message-form");

    const contactFormFeedback = document.querySelector("#contact-form-feedback");

    if (!contactForm) {
        return;
    }

    const contactName = document.querySelector("#contact-full-name");

    const contactEmail = document.querySelector("#contact-email");

    const contactPhone = document.querySelector("#contact-phone");

    const contactEnquiryType = document.querySelector("#contact-enquiry-type");

    const contactMessage = document.querySelector("#contact-message");

    const contactSubmitButton = contactForm.querySelector(".contact-submit-button");

    // Pre-fill enquiry details carried forward from Stay, Spa, Dining, or Experience pages.
    const urlParams = new URLSearchParams(window.location.search);
    const roomEnquiry = urlParams.get("room");
    const treatmentEnquiry = urlParams.get("treatment");
    const enquiryTypeParam = urlParams.get("enquiry");
    const subjectParam = urlParams.get("subject");
    const checkInParam = urlParams.get("checkin");
    const checkOutParam = urlParams.get("checkout");
    const guestsParam = urlParams.get("guests");

    if (contactEnquiryType && enquiryTypeParam) {
        const validEnquiry = Array.from(contactEnquiryType.options).some(
            (option) => option.value === enquiryTypeParam,
        );
        if (validEnquiry) {
            contactEnquiryType.value = enquiryTypeParam;
        }
    }

    if (roomEnquiry && contactMessage) {
        const roomLabels = {
            deluxe: "Deluxe Room",
            executive: "Executive Room",
            "junior-suite": "Junior Suite",
            "signature-suite": "Signature Suite",
        };
        if (roomLabels[roomEnquiry]) {
            if (contactEnquiryType) {
                contactEnquiryType.value = "reservations";
            }
            const stayDetails = [];
            if (checkInParam && checkOutParam) {
                stayDetails.push(`from ${checkInParam} to ${checkOutParam}`);
            }
            if (guestsParam) {
                stayDetails.push(
                    `for ${guestsParam} ${Number(guestsParam) === 1 ? "guest" : "guests"}`,
                );
            }
            const suffix = stayDetails.length ? ` (${stayDetails.join(", ")})` : "";
            contactMessage.value = `I would like to enquire about the ${roomLabels[roomEnquiry]}${suffix}.`;
        }
    } else if (treatmentEnquiry && contactMessage) {
        if (contactEnquiryType) {
            contactEnquiryType.value = "wellness";
        }
        contactMessage.value = `I would like to enquire about the ${treatmentEnquiry} treatment at Serenity Spa.`;
    } else if (subjectParam && contactMessage && !contactMessage.value.trim()) {
        contactMessage.value = `I would like to enquire about ${subjectParam}.`;
    }

    // =====================================================
    // 4. FIELD VALIDATION HELPERS
    // =====================================================

    const showContactFeedback = (message) => {
        if (contactFormFeedback) {
            contactFormFeedback.textContent = message;
        }
    };

    const clearContactFeedback = () => {
        if (contactFormFeedback) {
            contactFormFeedback.textContent = "";
        }
    };

    const validateContactField = (field) => {
        if (!field) {
            return true;
        }

        const fieldIsValid = field.checkValidity();

        field.setAttribute("aria-invalid", String(!fieldIsValid));

        return fieldIsValid;
    };

    const validateContactForm = () => {
        const requiredFields = [contactName, contactEmail, contactEnquiryType, contactMessage];

        let formIsValid = true;
        let firstInvalidField = null;

        requiredFields.forEach((field) => {
            if (!field) {
                formIsValid = false;
                return;
            }

            const fieldIsValid = validateContactField(field);

            if (!fieldIsValid) {
                formIsValid = false;

                if (!firstInvalidField) {
                    firstInvalidField = field;
                }
            }
        });

        // Reject names or messages containing only whitespace.
        if (contactName && !contactName.value.trim()) {
            contactName.setCustomValidity("Please enter your full name.");

            formIsValid = false;
            firstInvalidField = firstInvalidField || contactName;
        } else if (contactName) {
            contactName.setCustomValidity("");
        }

        if (contactMessage && !contactMessage.value.trim()) {
            contactMessage.setCustomValidity("Please enter your message.");

            formIsValid = false;
            firstInvalidField = firstInvalidField || contactMessage;
        } else if (contactMessage) {
            contactMessage.setCustomValidity("");
        }

        // Recheck fields after custom validation messages.
        requiredFields.forEach((field) => {
            if (field) {
                validateContactField(field);
            }
        });

        if (!formIsValid && firstInvalidField) {
            firstInvalidField.reportValidity();
            firstInvalidField.focus();
        }

        return formIsValid;
    };

    // =====================================================
    // 5. CLEAR VALIDATION FEEDBACK AS USERS TYPE
    // =====================================================

    const contactFormFields = [
        contactName,
        contactEmail,
        contactPhone,
        contactEnquiryType,
        contactMessage,
    ];

    contactFormFields.forEach((field) => {
        if (!field) {
            return;
        }

        const eventType = field.tagName === "SELECT" ? "change" : "input";

        field.addEventListener(eventType, () => {
            if (field === contactName || field === contactMessage) {
                if (field.value.trim()) {
                    field.setCustomValidity("");
                }
            }

            if (field.getAttribute("aria-invalid") === "true") {
                validateContactField(field);
            }

            clearContactFeedback();
        });
    });

    // =====================================================
    // 6. FORM SUBMISSION
    // =====================================================

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        clearContactFeedback();

        if (!validateContactForm()) {
            showContactFeedback("Please review the highlighted fields and try again.");

            return;
        }

        /*
         * IMPORTANT:
         * This page does not yet have a backend or form service.
         * Do not display a success message or clear the form
         * until a real submission has been confirmed.
         */

        showContactFeedback(
            "Your details are ready, but message delivery has not been configured yet. This form is a front-end demonstration only.",
        );
    });

    // =====================================================
    // 7. PREVENT ACCIDENTAL WHITESPACE-ONLY SUBMISSIONS
    // =====================================================

    if (contactName) {
        contactName.addEventListener("blur", () => {
            if (contactName.value.trim()) {
                contactName.value = contactName.value.trim();
            }
        });
    }
});
