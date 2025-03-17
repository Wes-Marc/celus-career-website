const locCarousel = {
    panel: document.querySelector(".loc-carousel__panel"),
    slides: Array.from(document.querySelectorAll(".loc-carousel__slide")),
    btnPreviousSlide: document.querySelector(".loc-carousel__left-control"),
    btnNextSlide: document.querySelector(".loc-carousel__right-control"),
    currentSlide: document.querySelector(".loc-carousel__slide"),
    currentNavigation: document.querySelector(".loc-carousel__navigation li[data-active]"),
    isAnimating: false,
};

locCarousel.btnNextSlide.addEventListener("click", nextSlide);
locCarousel.btnPreviousSlide.addEventListener("click", previousSlide);

/* 
Intersection Observer Config - Location Carousel Section
*/
let locationSectionObserver;
let intervalId;

const locationSectionOptions = {
    root: null,
    threshold: 0.8,
};

locationSectionObserver = new IntersectionObserver(handleLocationSection, locationSectionOptions);
locationSectionObserver.observe(locCarousel.panel.parentElement);

function handleLocationSection(entries, observer) {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            /*
                Location Carousel isn't a carousel on tablet or mobile views,
                and the controls are not visible. So checks if button is visible,
                and rotates the carousel only if it is.
            */
            const visibleCtrl = window.getComputedStyle(locCarousel.btnNextSlide).display !== "none";
            const autoScroll = document.querySelector(".loc-carousel").getAttribute("data-auto-scroll");
            if (visibleCtrl && autoScroll) {
                intervalId = setInterval(nextSlide, 8000);
            } else {
                return;
            }
        } else {
            clearInterval(intervalId);
        }
    });
}

/* 
Intersection Observer Config
*/
let intersectObserver;

const options = {
    root: locCarousel.panel,
    threshold: 0.8,
};

intersectObserver = new IntersectionObserver(handleIntersect, options);
locCarousel.slides.forEach((slide) => {
    intersectObserver.observe(slide);
});

/* 
Intersection Observer Callback
*/
function handleIntersect(entries, observer) {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            locCarousel.currentSlide = entry.target;
            locCarousel.currentNavigation.setAttribute("data-active", "false");
            locCarousel.currentNavigation = document.querySelector(`.${locCarousel.currentSlide.dataset.navitemref}`);
            const isActive = locCarousel.currentNavigation.dataset.active === "true";
            locCarousel.currentNavigation.setAttribute("data-active", !isActive);
        } else {
            return;
        }
    });
}

/* 
Mutation Observer Config
*/
let mutationObserver;

const mutationOptions = {
    childList: true,
};

mutationObserver = new MutationObserver(handleMutation);
mutationObserver.observe(locCarousel.panel, mutationOptions);

/* 
Mutation Observer Callback
*/
function handleMutation(records, observer) {
    records.forEach((record) => {
        record.addedNodes.forEach((node) => {
            intersectObserver.observe(node);
        });
    });
}

function nextSlide() {
    if (locCarousel.isAnimating) return; // Prevent multiple clicks
    locCarousel.isAnimating = true;

    if (!locCarousel.currentSlide.nextElementSibling) {
        const clone = locCarousel.panel.firstElementChild.cloneNode(true);
        locCarousel.panel.appendChild(clone);
        locCarousel.panel.scrollBy({ left: getScrollableSize(), behavior: "smooth" });
        setTimeout(() => {
            locCarousel.panel.removeChild(locCarousel.panel.firstElementChild);
            locCarousel.isAnimating = false;
        }, 800);
    } else {
        locCarousel.panel.scrollBy({ left: getScrollableSize(), behavior: "smooth" });
        setTimeout(() => {
            locCarousel.isAnimating = false; // Re-enable clicks
        }, 800);
    }
}

function previousSlide() {
    if (!locCarousel.currentSlide.previousElementSibling) {
        locCarousel.panel.scrollLeft = locCarousel.panel.scrollWidth - locCarousel.panel.clientWidth;
    } else {
        locCarousel.panel.scrollBy({ left: -getScrollableSize(), behavior: "smooth" });
    }
}

/*
	Calculates the slide/card size plus the gap
	so it can scroll properly into view
*/
function getScrollableSize() {
    return locCarousel.currentSlide.getBoundingClientRect().width;
}
