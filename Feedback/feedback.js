/* Feedback page behaviour. Keep interactive logic here; page structure belongs in the matching HTML file. */
"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("feedback-form");
    const status = document.getElementById("feedback-status");
    if (form && status) {
        form.addEventListener("submit", (event) => {
            event.preventDefault();
            if (!form.reportValidity()) return;
            status.textContent =
                "Your feedback has been reviewed locally, but it has not been sent or saved because submission is not connected yet.";
        });
    }
});
