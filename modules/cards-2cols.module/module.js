const cardsCarousel = {
    panel: document.querySelector(".cards-2cols__slides"),
    slides: document.querySelectorAll(".cards-2cols__slide"),
    btnPreviousSlide: document.querySelector(".cards-2cols__left-control"),
    btnNextSlide: document.querySelector(".cards-2cols__right-control"),
    currentSlide: null,
    currentNavigation: document.querySelector("li[data-active]"),
};

createObserver(cardsCarousel.panel, cardsCarousel.slides);
if (cardsCarousel.btnNextSlide || cardsCarousel.btnPreviousSlide) {
    cardsCarousel.btnNextSlide.addEventListener("click", nextSlide);
    cardsCarousel.btnPreviousSlide.addEventListener("click", previousSlide);
}

/* 
Intersection Observer Config
*/
function handleIntersect(entries, observer) {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            cardsCarousel.currentSlide = entry.target;
            cardsCarousel.currentNavigation.setAttribute("data-active", "false");
            cardsCarousel.currentNavigation = document.querySelector(
                `.${cardsCarousel.currentSlide.dataset.navitemref}`
            );
            const isActive = cardsCarousel.currentNavigation.dataset.active === "true";
            cardsCarousel.currentNavigation.setAttribute("data-active", !isActive);
            changeBtnStatus();
        } else {
            return;
        }
    });
}

function createObserver(root, observedElement) {
    let observer;

    const options = {
        root: root,
        threshold: 0.8,
    };

    observer = new IntersectionObserver(handleIntersect, options);
    observedElement.forEach((element) => {
        observer.observe(element);
    });
}

function nextSlide() {
    const next = cardsCarousel.currentSlide.nextElementSibling;
    if (next) {
        next.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

function previousSlide() {
    const previous = cardsCarousel.currentSlide.previousElementSibling;
    if (previous) {
        previous.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

function changeBtnStatus() {
    cardsCarousel.currentSlide.previousElementSibling
        ? cardsCarousel.btnPreviousSlide.setAttribute("data-status", "on")
        : cardsCarousel.btnPreviousSlide.setAttribute("data-status", "off");
    cardsCarousel.currentSlide.nextElementSibling
        ? cardsCarousel.btnNextSlide.setAttribute("data-status", "on")
        : cardsCarousel.btnNextSlide.setAttribute("data-status", "off");
}
