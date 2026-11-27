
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