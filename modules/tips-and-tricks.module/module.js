const triggerBtns = Array.from(document.querySelectorAll(".tips-tricks__trigger"));
const panels = Array.from(document.querySelectorAll(".tips-tricks__panel"));

triggerBtns.forEach((button) => {
    button.addEventListener("click", function (event) {
        panels.forEach((panel) => {
            if (event.target.getAttribute("aria-controls") === panel.id) {
                panel.classList.toggle("tips-tricks__panel--open");
                panel.parentElement.classList.toggle("tips-tricks__accordion-item--open");
            } else {
                panel.classList.remove("tips-tricks__panel--open");
                panel.parentElement.classList.remove("tips-tricks__accordion-item--open");
            }
        });
    });
});
