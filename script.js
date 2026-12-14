// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const menuOpen = navLinks.classList.contains("active");


    menuToggle.setAttribute("aria-expanded", menuOpen);

});


// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");
       

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// SELECT HOLIDAY PLAN
const chooseButtons = document.querySelectorAll(".choose-button");
const holidayType = document.getElementById("holidayType");

chooseButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedPlan = button.dataset.plan;

        holidayType.value = selectedPlan;

        document.getElementById("planner").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// SELECT DESTINATION
const destinationButtons =
    document.querySelectorAll(".destination-select");

const destination = document.getElementById("destination");

destinationButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        destination.value = button.dataset.destination;

        document.getElementById("planner").scrollIntoView({
            behavior: "smooth"
        });

    });

});


// PREVENT PAST TRAVEL DATES
const travelDate = document.getElementById("travelDate");

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

travelDate.min = localDate;


// TRIP PLANNER FORM
const tripForm = document.getElementById("tripForm");
const tripResult = document.getElementById("tripResult");

tripForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("travellerName").value.trim();

    const email =
        document.getElementById("travellerEmail").value.trim();

    const place =
        destination.value;

    const plan =
        holidayType.value;

    const date =
        travelDate.value;

    const people =
        document.getElementById("travellers").value;

    const budget =
        document.getElementById("budget").value || "Not specified";

    const duration =
        document.getElementById("duration").value || "Not specified";

    const requirements =
        document.getElementById("requirements").value.trim()
        || "No additional requirements";

    // DISPLAY TRIP SUMMARY
    tripResult.innerHTML = `
        <h3>Thank You, ${escapeHTML(name)}!</h3>

        <p>Your trip preferences have been recorded in this preview.</p>

        <p><strong>Name:</strong> ${escapeHTML(name)}</p>
        <p><strong>Email:</strong> ${escapeHTML(email)}</p>
        <p><strong>Destination:</strong> ${escapeHTML(place)}</p>
        <p><strong>Holiday Plan:</strong> ${escapeHTML(plan)}</p>
        <p><strong>Travel Date:</strong> ${escapeHTML(date)}</p>
        <p><strong>Travellers:</strong> ${escapeHTML(people)}</p>
        <p><strong>Budget:</strong> ${escapeHTML(budget)}</p>
        <p><strong>Duration:</strong> ${escapeHTML(duration)}</p>
        <p><strong>Requirements:</strong> ${escapeHTML(requirements)}</p>

        <p class="success-message">
            Thank you for choosing our travel website!
        </p>
    `;

    tripResult.classList.add("show");

    tripResult.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

});


// SAFELY DISPLAY USER INPUT
function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function(character) {

        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return characters[character];

    });

}


// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();