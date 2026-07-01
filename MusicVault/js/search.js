/* =========================
   MUSICVAULT SEARCH ENGINE
   ========================= */

/* SAMPLE MUSIC DATABASE (demo data) */
const musicData = [
    {
        title: "Dream Night",
        artist: "Royal Artist",
        category: "pop",
        file: "assets/music/song1.mp3",
        image: "assets/images/song1.jpg"
    },
    {
        title: "Freedom Beat",
        artist: "Open Beats",
        category: "hip hop",
        file: "assets/music/song2.mp3",
        image: "assets/images/song2.jpg"
    },
    {
        title: "Summer Sky",
        artist: "Creative Sound",
        category: "amapiano",
        file: "assets/music/song3.mp3",
        image: "assets/images/song3.jpg"
    },
    {
        title: "Peace Vibes",
        artist: "Calm Waves",
        category: "gospel",
        file: "assets/music/song4.mp3",
        image: "assets/images/song4.jpg"
    }
];

/* =========================
   GET ELEMENTS
   ========================= */

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const resultsContainer = document.getElementById("resultsContainer");
const searchInfo = document.getElementById("searchInfo");

/* =========================
   RENDER MUSIC CARDS
   ========================= */

function renderResults(results) {
    resultsContainer.innerHTML = "";

    if (results.length === 0) {
        resultsContainer.innerHTML = `
            <p style="color:#aaa;">No results found.</p>
        `;
        return;
    }

    results.forEach(song => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <img src="${song.image}" alt="${song.title}">
            <h3>${song.title}</h3>
            <p>${song.artist}</p>

            <audio controls>
                <source src="${song.file}" type="audio/mp3">
            </audio>

            <a href="${song.file}" download class="download">
                Download
            </a>
        `;

        resultsContainer.appendChild(card);
    });
}

/* =========================
   SEARCH FUNCTION
   ========================= */

function performSearch(query) {
    const filtered = musicData.filter(song => {
        return (
            song.title.toLowerCase().includes(query) ||
            song.artist.toLowerCase().includes(query) ||
            song.category.toLowerCase().includes(query)
        );
    });

    searchInfo.textContent = `Showing results for: "${query}"`;

    renderResults(filtered);
}

/* =========================
   SEARCH BUTTON CLICK
   ========================= */

searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim().toLowerCase();

    if (query === "") {
        alert("Please enter something to search");
        return;
    }

    performSearch(query);
});

/* ENTER KEY SEARCH */
searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});

/* =========================
   URL SEARCH (?q=)
   ========================= */

window.addEventListener("load", () => {
    const params = new URLSearchParams(window.location.search);
    const query = params.get("q");

    if (query) {
        searchInput.value = query;
        performSearch(query.toLowerCase());
    } else {
        renderResults(musicData);
    }
});