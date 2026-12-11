const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const form = document.querySelector(".form");

form.addEventListener("submit", event => {
    event.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    if (!username || !password) {
        alert("Enter a username and password.");
        return;
    }

    const users = JSON.parse(localStorage.getItem("data") || "[]");
    if (users.some(user => user.name?.toLowerCase() === username.toLowerCase())) {
        alert("An account with this username already exists.");
        return;
    }

    users.push({ name: username, password, watchList: [] });
    localStorage.setItem("data", JSON.stringify(users));
    window.location.href = "index3.html";
});
