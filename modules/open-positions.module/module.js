const jobList = [];
const hostname = "celus";
const lang = "en";
const container = document.getElementById("job-postings");
const filterContainer = document.getElementById("positions__filter-wrapper");
const noJobsMessage = document.querySelector(".positions__no-jobs");
let jobs = [];

async function init() {
    await fetchJobPostings();
    enableFilterButton(filterContainer.children, jobs);
    renderJobs(container, jobs);
}

init();

filterContainer.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
        if (event.target.dataset.location === "all") {
            setActiveFilter(event.target);
            renderJobs(container, jobs);
        } else {
            setActiveFilter(event.target);
            const location = event.target.dataset.location;
            filterByLocation(location);
        }
    }
});

// Draw job postings from Personio API
async function fetchJobPostings() {
    const response = await fetch(`https://${hostname}.jobs.personio.de/xml?language=${lang}`);
    const xmlData = await response.text();
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(xmlData, "application/xml");
    jobs = Array.from(xmlDoc.getElementsByTagName("position"));
}

function renderJobs(container, jobs) {
    container.innerHTML = "";

    if (jobs.length === 0) {
        noJobsMessage.style.display = "flex";
    } else {
        filterContainer.style.display = "flex";
        noJobsMessage.style.display = "none";
        jobs.forEach((job) => {
            const id = job.getElementsByTagName("id")[0]?.textContent;
            const title = job.getElementsByTagName("name")[0]?.textContent;
            const location = job.getElementsByTagName("office")[0]?.textContent;
            const schedule = job.getElementsByTagName("schedule")[0]?.textContent;

            let detailLink = `https://${hostname}.jobs.personio.de/job/${id}`;

            const jobElement = `
                    <div class="positions__job">
                        <a class="positions__link" href="${detailLink}" target="_blank" alt="Job Details">
                            <div class="positions__content">
                                <h3 class="positions__job-title">
                                    ${title}
                                </h3>
                                <div class="positions__info-wrapper">
                                    <p class="positions__job-info">
                                        <span class="positions__info-icon">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="13" height="15" viewBox="0 0 13 15" fill="none"><path d="M6.38431 8.03865C7.57385 8.03865 8.53816 7.07434 8.53816 5.8848C8.53816 4.69527 7.57385 3.73096 6.38431 3.73096C5.19478 3.73096 4.23047 4.69527 4.23047 5.8848C4.23047 7.07434 5.19478 8.03865 6.38431 8.03865Z" stroke="#247BFE" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.7692 5.88462C11.7692 10.7308 6.38462 14.5 6.38462 14.5C6.38462 14.5 1 10.7308 1 5.88462C1 4.45653 1.56731 3.08693 2.57712 2.07712C3.58693 1.06731 4.95653 0.5 6.38462 0.5C7.8127 0.5 9.1823 1.06731 10.1921 2.07712C11.2019 3.08693 11.7692 4.45653 11.7692 5.88462V5.88462Z" stroke="#247BFE" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        </span>
                                        ${location}
                                    </p>
                                    <span class="positions__info-divider">/</span>
                                    <p class="positions__job-info">
                                        <span class="positions__info-icon">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="17" height="15" viewBox="0 0 17 15" fill="none"><path d="M15.4059 3.04541H1.40589C1.05444 3.04541 0.769531 3.33032 0.769531 3.68177V13.8636C0.769531 14.215 1.05444 14.5 1.40589 14.5H15.4059C15.7573 14.5 16.0423 14.215 16.0423 13.8636V3.68177C16.0423 3.33032 15.7573 3.04541 15.4059 3.04541Z" stroke="#247BFE" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.5882 3.04545V1.77273C11.5882 1.43518 11.4542 1.11146 11.2155 0.872773C10.9768 0.63409 10.6531 0.5 10.3155 0.5H6.49734C6.15979 0.5 5.83607 0.63409 5.59738 0.872773C5.3587 1.11146 5.22461 1.43518 5.22461 1.77273V3.04545" stroke="#247BFE" stroke-linecap="round" stroke-linejoin="round"/><path d="M0.769531 10.0454H16.0423" stroke="#247BFE" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        </span>
                                        ${schedule}
                                    </p>
                                </div>
                            </div>
                            <div class="positions__icon">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9.64355 14.9194L15.8129 8.75005L9.64356 2.58067" stroke="#247BFE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.8124 8.75L2.6875 8.75" stroke="#247BFE" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            </div>
                        </a>
                    </div>
                `;

            container.insertAdjacentHTML("beforeend", jobElement);
        });
    }
}

function enableFilterButton(buttons, jobs) {
    const uniqueLocations = new Set(
        jobs.map((job) => {
            const location = job.getElementsByTagName("office")[0]?.textContent.split(" ");
            return location[location.length - 1];
        })
    );

    Array.from(buttons).forEach((button) => {
        if (uniqueLocations.has(button.dataset.location)) {
            button.removeAttribute("disabled");
        }
    });
}

function filterByLocation(location) {
    const filteredJobs = jobs.filter((job) => job.getElementsByTagName("office")[0]?.textContent.includes(location));
    renderJobs(container, filteredJobs);
}

function setActiveFilter(button) {
    Array.from(filterContainer.children).forEach((filter) => {
        if (filter !== button) {
            filter.setAttribute("data-active", "false");
        } else {
            button.setAttribute("data-active", "true");
        }
    });
}
