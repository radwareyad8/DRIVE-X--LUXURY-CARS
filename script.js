// View Details Buttons
let carButtons = document.querySelectorAll(".car-btn");

carButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        alert("Thank you for your interest in DRIVE X!");
    });
});