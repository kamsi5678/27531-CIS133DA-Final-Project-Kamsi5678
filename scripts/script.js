
/*
    Author: Kamsi Offor
    Course: CIS133DA
    Section: 27531
    Final Exam Project
*/

// Display a confirmation message when the community interest form is submitted.
document.addEventListener("DOMContentLoaded", function () {
    const interestForm = document.getElementById("interestForm");
    const formMessage = document.getElementById("formMessage");

    if (interestForm && formMessage) {
        interestForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const visitorName = document.getElementById("visitorName").value;

            formMessage.textContent =
                "Thank you, " + visitorName +
                "! Your interest has been received.";

            interestForm.reset();
        });
    }
});
