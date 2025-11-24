// SHOW POPUP AFTER FORM SUBMIT
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    // TAMPILKAN POPUP
    document.getElementById("thankYouPopup").style.display = "flex";

    // RESET FORM
    this.reset();
});

// CLOSE POPUP
document.getElementById("closePopup").addEventListener("click", function () {
    document.getElementById("thankYouPopup").style.display = "none";
});
