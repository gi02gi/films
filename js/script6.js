const frame = document.getElementById("frame");
const trailer = localStorage.getItem("trailer");
const message = document.getElementById("trailer-message");

if (trailer && /^https:\/\/www\.youtube\.com\/embed\/[\w-]+$/.test(trailer)) {
    frame.src = trailer;
} else {
    frame.hidden = true;
    message.hidden = false;
}
