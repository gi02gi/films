const trailers = {
    "Under the Dome": "https://www.youtube.com/embed/f_Y5YeYrqUk",
    "Person of Interest": "https://www.youtube.com/embed/WOnQ8CD3v4g",
    "Bitten": "https://www.youtube.com/embed/-il2Tk6YEB0",
    "Arrow": "https://www.youtube.com/embed/XQS7JkQmlx8",
    "True Detective": "https://www.youtube.com/embed/fVQUcaO4AvE",
    "The 100": "https://www.youtube.com/embed/aDrsItJ_HU4",
    "Homeland": "https://www.youtube.com/embed/XWXYRG_tckY",
    "Glee": "https://www.youtube.com/embed/cH4AFK-RMZw",
    "Revenge": "https://www.youtube.com/embed/6TnS5M6j6iQ",
    "Grimm": "https://www.youtube.com/embed/2rVy3RBJmNo",
    "The Flash": "https://www.youtube.com/embed/Yj0l7iGKh8g",
    "Gotham": "https://www.youtube.com/embed/VHKPrMt3yx0"
};

const root = document.getElementById("root");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const browseHeading = document.getElementById("browse-heading");
const activeUserLabel = document.getElementById("user");
let popularShows = [];
let latestRequest = 0;

function showMessage(message) {
    root.replaceChildren();
    const text = document.createElement("p");
    text.className = "load-message";
    text.textContent = message;
    root.appendChild(text);
}

function getActiveUser() {
    const users = JSON.parse(localStorage.getItem("data") || "[]");
    return users.find(user => user.name === localStorage.getItem("active"));
}

const signedInUser = getActiveUser();
if (signedInUser) {
    activeUserLabel.textContent = `Hi, ${signedInUser.name}`;
    activeUserLabel.hidden = false;
}

function createShowCard(show) {
    const card = document.createElement("article");
    card.className = "card";

    const image = document.createElement("img");
    image.alt = `${show.name} poster`;
    if (show.image?.medium) image.src = show.image.medium;
    else image.hidden = true;
    card.appendChild(image);

    const title = document.createElement("h3");
    title.textContent = show.name;
    card.appendChild(title);

    const genres = document.createElement("h4");
    genres.textContent = (show.genres || []).join(", ") || "TV show";
    card.appendChild(genres);

    const trailerButton = document.createElement("button");
    trailerButton.className = "trailer-link";
    trailerButton.type = "button";
    trailerButton.textContent = "Watch trailer";
    trailerButton.addEventListener("click", () => {
        const trailerUrl = trailers[show.name];
        if (!trailerUrl) {
            alert("Trailer is not available for this show yet.");
            return;
        }
        localStorage.setItem("trailer", trailerUrl);
        window.location.href = "trailer.html";
    });
    card.appendChild(trailerButton);

    const addButton = document.createElement("button");
    addButton.className = "add-btn";
    addButton.type = "button";
    addButton.textContent = "Add to watchlist";

    const user = getActiveUser();
    if (user?.watchList?.some(item => item.id === show.id)) {
        addButton.textContent = "Added";
        addButton.classList.add("watch");
    }

    addButton.addEventListener("click", () => {
        const activeUser = getActiveUser();
        if (!activeUser) {
            alert("Please log in before adding shows to your watchlist.");
            window.location.href = "index3.html";
            return;
        }

        activeUser.watchList = activeUser.watchList || [];
        if (activeUser.watchList.some(item => item.id === show.id)) return;
        activeUser.watchList.push({
            id: show.id,
            name: show.name,
            image: show.image?.medium || "",
            genres: show.genres || []
        });

        const users = JSON.parse(localStorage.getItem("data") || "[]");
        const userIndex = users.findIndex(item => item.name === activeUser.name);
        users[userIndex] = activeUser;
        localStorage.setItem("data", JSON.stringify(users));
        addButton.textContent = "Added";
        addButton.classList.add("watch");
    });
    card.appendChild(addButton);
    return card;
}

function renderShows(shows) {
    root.replaceChildren();
    if (!shows.length) {
        showMessage("No shows found. Try another title.");
        return;
    }
    shows.forEach(show => root.appendChild(createShowCard(show)));
}

async function searchShows(query) {
    const requestId = ++latestRequest;
    root.setAttribute("aria-busy", "true");
    browseHeading.textContent = query ? "Search results" : "Popular picks";

    if (!query) {
        if (popularShows.length) {
            renderShows(popularShows);
            root.setAttribute("aria-busy", "false");
            return;
        }
        showMessage("Loading popular shows...");
        try {
            const response = await fetch("https://api.tvmaze.com/shows");
            if (!response.ok) throw new Error("Show request failed");
            popularShows = (await response.json()).slice(0, 12);
            if (requestId === latestRequest) renderShows(popularShows);
        } catch {
            if (requestId === latestRequest) showMessage("Shows could not be loaded. Check your connection and try again.");
        }
        if (requestId === latestRequest) root.setAttribute("aria-busy", "false");
        return;
    }

    showMessage(`Searching for "${query}"...`);
    try {
        const response = await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(query)}`);
        if (!response.ok) throw new Error("Search request failed");
        const results = await response.json();
        if (requestId === latestRequest) renderShows(results.map(result => result.show));
    } catch {
        if (requestId === latestRequest) showMessage("Search failed. Check your connection and try again.");
    }
    if (requestId === latestRequest) root.setAttribute("aria-busy", "false");
}

searchForm.addEventListener("submit", event => {
    event.preventDefault();
    searchShows(searchInput.value.trim());
});

searchInput.addEventListener("search", () => {
    if (!searchInput.value.trim()) searchShows("");
});

searchShows("");
