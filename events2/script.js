
// =====================================
// 1. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


// =====================================
// 2. TICKET PRICE CALCULATOR
// =====================================

const matchSelect = document.getElementById("matchSelect");
const ticketType = document.getElementById("ticketType");
const quantity = document.getElementById("quantity");
const totalPrice = document.getElementById("totalPrice");
const bookingMessage = document.getElementById("bookingMessage");

function calculateTotal() {

    if (!matchSelect || !ticketType || !quantity || !totalPrice) {
        return;
    }

    const matchPrice = Number(
        matchSelect.selectedOptions[0]?.dataset.price || 0
    );

    const extra = Number(
        ticketType.selectedOptions[0]?.dataset.extra || 0
    );

    const count = Math.max(
        1,
        Math.min(10, Number(quantity.value) || 1)
    );

    quantity.value = count;

    const pricePerTicket = Math.max(0, matchPrice + extra);

    totalPrice.textContent =
        `KSh ${(pricePerTicket * count).toLocaleString("en-KE")}`;
}

if (matchSelect && ticketType && quantity) {

    [matchSelect, ticketType, quantity].forEach(element => {
        element.addEventListener("change", calculateTotal);
        element.addEventListener("input", calculateTotal);
    });

    calculateTotal();
}


// =====================================
// 3. FIXTURE TICKET BUTTONS
// =====================================

document.querySelectorAll("[data-match]").forEach(button => {

    button.addEventListener("click", () => {

        const matchName = button.dataset.match;

        if (!matchSelect) return;

        const option = [...matchSelect.options].find(
            item => item.value === matchName
        );

        if (option) {
            matchSelect.value = option.value;
            calculateTotal();
        }

        document.getElementById("tickets")?.scrollIntoView({
            behavior: "smooth"
        });

    });

});


// =====================================
// 4. DEMO BOOKING CONFIRMATION
// =====================================

const ticketForm = document.getElementById("ticketForm");

if (ticketForm) {

    ticketForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();

        const email = document.getElementById("customerEmail").value.trim();

        if (!name || !email) {

            bookingMessage.textContent =
                "Please enter your name and email.";

            bookingMessage.className = "booking-message error";

            return;
        }

        const matchName = matchSelect.value;
        const count = Number(quantity.value);

        bookingMessage.textContent =
            `Thank you, ${name}! Your demo booking request for ${count} ticket(s) to ${matchName} has been confirmed on this page.`;

        bookingMessage.className = "booking-message";

        ticketForm.reset();

        calculateTotal();

    });

}


// =====================================
// 5. NEWS SEARCH
// =====================================

const newsSearch = document.getElementById("newsSearch");

const newsCards = [
    ...document.querySelectorAll(".news-card")
];

const noNews = document.getElementById("noNews");

if (newsSearch) {

    newsSearch.addEventListener("input", () => {

        const query = newsSearch.value.toLowerCase().trim();

        let visibleCount = 0;

        newsCards.forEach(card => {

            const content =
                `${card.dataset.search || ""} ${card.textContent}`.toLowerCase();

            const matches = content.includes(query);

            card.hidden = !matches;

            if (matches) visibleCount++;

        });

        if (noNews) {
            noNews.hidden = visibleCount !== 0;
        }

    });

}
// =====================================
// SIGN UP DROPDOWN
// =====================================

const dropdown = document.querySelector(".dropdown");
const dropdownToggle = document.querySelector(".dropdown-toggle");

if (dropdown && dropdownToggle) {

    dropdownToggle.setAttribute("aria-expanded", "false");

    dropdownToggle.addEventListener("click", () => {

        const isOpen = dropdown.classList.toggle("open");

        dropdownToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    document.addEventListener("click", event => {

        if (!dropdown.contains(event.target)) {

            dropdown.classList.remove("open");

            dropdownToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


