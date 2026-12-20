
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formMessage").textContent =
        "Thank you! Your form has been submitted successfully.";

    this.reset();
});
