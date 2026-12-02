
// NextGen Digital Solutions

// Welcome message in browser console
console.log("Welcome to NextGen Digital Solutions!");

// Smooth navigation
document.querySelectorAll('nav a').forEach(function(link) {
    link.addEventListener('click', function() {
        console.log("Navigation clicked:", link.textContent);
    });
});

// Website loaded message
window.addEventListener('load', function() {
    console.log("NextGen website loaded successfully!");
});
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    const whatsappNumber = "919703149506";

    const whatsappMessage =
        `Hello NextGen Digital Solutions!

Name: ${name}
Customer WhatsApp: ${phone}
Service: ${service}
Project Details: ${message}`;

    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
});