const image = document.getElementById("photo");
const imageInput = document.getElementById("photo-url");
const username = document.getElementById("user");
const form = document.querySelector(".profile-card form");

const users = JSON.parse(localStorage.getItem("data") || "[]");
const activeUser = users.find(item => item.name === localStorage.getItem("active"));
username.textContent = activeUser?.name || "Guest";
if (activeUser?.profilePhoto) image.src = activeUser.profilePhoto;
if (!activeUser) username.insertAdjacentHTML("afterend", '<a href="index3.html">Log in to view your profile</a>');

form.addEventListener("submit", event => {
    event.preventDefault();
    const url = imageInput.value.trim();
    if (!url || !activeUser) return;
    let parsedUrl;
    try {
        parsedUrl = new URL(url);
    } catch {
        return;
    }
    if (!["https:", "http:"].includes(parsedUrl.protocol)) return;

    image.src = parsedUrl.href;
    activeUser.profilePhoto = parsedUrl.href;
    const userIndex = users.findIndex(item => item.name === activeUser.name);
    users[userIndex] = activeUser;
    localStorage.setItem("data", JSON.stringify(users));
});
