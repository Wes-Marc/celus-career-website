/**
 * Inserts the current year into the <time> element
 * with the ID "footer__footnote-year".
 */
document.addEventListener("DOMContentLoaded", function () {
    const currentYear = new Date().getFullYear();
    document.getElementById("footer__footnote-year").textContent = currentYear;
});
