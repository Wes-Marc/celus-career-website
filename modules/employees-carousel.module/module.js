const employeesCarousel = {
    panel: document.querySelector(".employees-carousel__panel"),
    slides: Array.from(document.querySelectorAll(".employees-carousel__slide")),
    btnPreviousSlide: document.querySelector(".employees-carousel__left-control"),
    btnNextSlide: document.querySelector(".employees-carousel__right-control"),
    currentSlide: document.querySelector(".employees-carousel__slide"),
    currentNavigation: document.querySelector(".employees-carousel__navigation li[data-active]"),
    isAnimating: false,
};

employeesCarousel.btnNextSlide.addEventListener("click", nextSlide);
employeesCarousel.btnPreviousSlide.addEventListener("click", previousSlide);

/* 
Intersection Observer Config - employees Carousel Section
*/
let employeesSectionObserver;
let intervalId;

const employeesSectionOptions = {
    root: null,
    threshold: 0.8,
};

employeesSectionObserver = new IntersectionObserver(handleemployeesSection, employeesSectionOptions);
employeesSectionObserver.observe(employeesCarousel.panel.parentElement);

function handleemployeesSection(entries, observer) {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            /*
                employees Carousel isn't a carousel on tablet or mobile views,
                and the controls are not visible. So checks if button is visible,
                and rotates the carousel only if it is.
            */
            const visibleCtrl = window.getComputedStyle(employeesCarousel.btnNextSlide).display !== "none";
            const autoScroll = document.querySelector(".employees-carousel").getAttribute("data-auto-scroll");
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
    root: employeesCarousel.panel,
    threshold: 0.8,
};

intersectObserver = new IntersectionObserver(handleIntersect, options);
employeesCarousel.slides.forEach((slide) => {
    intersectObserver.observe(slide);
});

/* 
Intersection Observer Callback
*/
function handleIntersect(entries, observer) {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            employeesCarousel.currentSlide = entry.target;
            employeesCarousel.currentNavigation.setAttribute("data-active", "false");
            employeesCarousel.currentNavigation = document.querySelector(
                `.${employeesCarousel.currentSlide.dataset.navitemref}`
            );
            const isActive = employeesCarousel.currentNavigation.dataset.active === "true";
            employeesCarousel.currentNavigation.setAttribute("data-active", !isActive);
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
mutationObserver.observe(employeesCarousel.panel, mutationOptions);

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
    if (employeesCarousel.isAnimating) return; // Prevent multiple clicks
    employeesCarousel.isAnimating = true;

    if (!employeesCarousel.currentSlide.nextElementSibling) {
        const clone = employeesCarousel.panel.firstElementChild.cloneNode(true);
        employeesCarousel.panel.appendChild(clone);
        employeesCarousel.panel.scrollBy({ left: getScrollableSize(), behavior: "smooth" });
        setTimeout(() => {
            employeesCarousel.panel.removeChild(employeesCarousel.panel.firstElementChild);
            employeesCarousel.isAnimating = false;
        }, 800);
    } else {
        employeesCarousel.panel.scrollBy({ left: getScrollableSize(), behavior: "smooth" });
        setTimeout(() => {
            employeesCarousel.isAnimating = false; // Re-enable clicks
        }, 800);
    }
}

function previousSlide() {
    if (!employeesCarousel.currentSlide.previousElementSibling) {
        employeesCarousel.panel.scrollLeft = employeesCarousel.panel.scrollWidth - employeesCarousel.panel.clientWidth;
    } else {
        employeesCarousel.panel.scrollBy({ left: -getScrollableSize(), behavior: "smooth" });
    }
}

/*
	Calculates the slide/card size plus the gap
	so it can scroll properly into view
*/
function getScrollableSize() {
    return employeesCarousel.currentSlide.getBoundingClientRect().width;
}
