/* =========================
   MUSICVAULT MAIN JS
   ========================= */

/* DARK MODE TOGGLE */
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    // Save preference
    if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
        themeBtn.innerHTML = "🌙";
    } else {
        localStorage.setItem("theme", "dark");
        themeBtn.innerHTML = "☀️";
    }
});

/* LOAD SAVED THEME */
window.addEventListener("load", () => {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeBtn.innerHTML = "🌙";
    } else {
        themeBtn.innerHTML = "☀️";
    }
});


/* =========================
   HERO SEARCH REDIRECT
   ========================= */

const heroSearchInput = document.querySelector(".search-container input");
const heroSearchBtn = document.querySelector(".search-container button");

function goToSearch() {
    const query = heroSearchInput.value.trim();

    if (query !== "") {
        // pass query to search page
        window.location.href = `search.html?q=${encodeURIComponent(query)}`;
    } else {
        alert("Please enter a song or artist name");
    }
}

heroSearchBtn.addEventListener("click", goToSearch);

heroSearchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        goToSearch();
    }
});


/* =========================
   SIMPLE CARD ANIMATION
   ========================= */

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.boxShadow = "0 10px 25px rgba(29,185,84,0.3)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.boxShadow = "none";
    });
});


/* =========================
   CATEGORY CLICK EFFECT
   ========================= */

const categories = document.querySelectorAll(".category-grid div");

categories.forEach(cat => {
    cat.addEventListener("click", () => {
        const category = cat.textContent;
        alert("You selected: " + category);

        // later we can link this to search results
        window.location.href = `search.html?category=${encodeURIComponent(category)}`;
    });
});


/* =========================
   NEWSLETTER FORM
   ========================= */

const newsletterForm = document.querySelector(".newsletter form");

newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = newsletterForm.querySelector("input").value;

    if (email.includes("@")) {
        alert("Thank you for subscribing!");
        newsletterForm.reset();
    } else {
        alert("Please enter a valid email address");
    }
});