const watchlistRoot = document.getElementById("watchlist-root");

function getActiveUser() {
    const users = JSON.parse(localStorage.getItem("data") || "[]");
    return users.find(user => user.name === localStorage.getItem("active"));
}

function renderWatchlist() {
    const user = getActiveUser();
    const watchlist = user?.watchList || [];
    watchlistRoot.innerHTML = "";

    if (!user) {
        watchlistRoot.innerHTML = '<p>Please <a href="index3.html">log in</a> to view your watchlist.</p>';
        return;
    }
    if (watchlist.length === 0) {
        watchlistRoot.innerHTML = "<p>Your watchlist is empty.</p>";
        return;
    }

    watchlist.forEach(movie => {
        const card = document.createElement("article");
        card.className = "card";

        const image = document.createElement("img");
        image.alt = `${movie.name || "Show"} poster`;
        if (movie.image) {
            image.src = movie.image;
            card.appendChild(image);
        }

        const title = document.createElement("h3");
        title.textContent = movie.name || "Untitled show";
        card.appendChild(title);

        const genres = document.createElement("h4");
        genres.textContent = (movie.genres || []).join(", ");
        card.appendChild(genres);

        const removeButton = document.createElement("button");
        removeButton.className = "remove-btn";
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => removeFromWatchlist(movie.id));
        card.appendChild(removeButton);
        watchlistRoot.appendChild(card);
    });
}

function removeFromWatchlist(id) {
    const users = JSON.parse(localStorage.getItem("data") || "[]");
    const user = users.find(item => item.name === localStorage.getItem("active"));
    if (!user) return;
    user.watchList = (user.watchList || []).filter(movie => movie.id !== id);
    localStorage.setItem("data", JSON.stringify(users));
    renderWatchlist();
}

renderWatchlist();
