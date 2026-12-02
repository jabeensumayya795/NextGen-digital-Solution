const appointmentForm = document.querySelector(".appointment form");

appointmentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Your appointment request has been submitted successfully!");

    appointmentForm.reset();
});