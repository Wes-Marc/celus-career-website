const interview = {
    panel: document.querySelector(".interview__steps"),
    btnPreviousCard: document.querySelector(".interview__left-control"),
    btnNextCard: document.querySelector(".interview__right-control"),
};

interview.btnNextCard.addEventListener("click", nextCard);
interview.btnPreviousCard.addEventListener("click", previousCard);
interview.panel.addEventListener("scroll", changeBtnStatus); // Listen for scroll event

function nextCard() {
    interview.panel.scrollBy({ left: getScrollableSize(), behavior: "smooth" });
}

function previousCard() {
    interview.panel.scrollBy({ left: -getScrollableSize(), behavior: "smooth" });
}

/*
	Calculates the slide/card size plus the gap
	so it can scroll properly into view
*/
function getScrollableSize() {
    const cardWidth = interview.panel.firstElementChild.getBoundingClientRect().width;
    const carouselGap = getComputedStyle(interview.panel).gap;
    const amount = cardWidth + parseFloat(carouselGap);
    return amount;
}

function changeBtnStatus() {
    const atStart = interview.panel.scrollLeft <= 0;
    const atEnd = interview.panel.scrollLeft + interview.panel.clientWidth >= interview.panel.scrollWidth - 1;

    interview.btnPreviousCard.setAttribute("data-status", atStart ? "off" : "on");
    interview.btnNextCard.setAttribute("data-status", atEnd ? "off" : "on");
}
