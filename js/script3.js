const usernameInput = document.getElementById("inpu1");
const passwordInput = document.getElementById("input2");
const form = document.querySelector(".form");

form.addEventListener("submit", event => {
    event.preventDefault();
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    const users = JSON.parse(localStorage.getItem("data") || "[]");
    const user = users.find(item => item.name?.toLowerCase() === username.toLowerCase() && item.password === password);

    if (!user) {
        alert("Incorrect username or password.");
        return;
    }

    localStorage.setItem("active", user.name);
    window.location.href = "index.html";
});
