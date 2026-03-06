function changeText() {
    document.getElementById("text").innerText = "Hello DOM";
}
// -------------------------------------------

function updateText() {
    document.getElementById("para").innerText = "Text updated using DOM";
}
// --------------------------------------------
function showName() {
    // input ki value read karo
    let userName = document.getElementById("name").value;

    // paragraph me show karo
    document.getElementById("result").innerText = userName;
}
// ----------------------------------------------------
setTimeout(function () {
    document.getElementById("msg").innerText = "Welcome to JavaScript";
}, 2000); // 2000 milliseconds = 2 seconds
// ---------------------------------------------------

function changeMessage() {
    document.getElementById("message").innerText = "Button Clicked";
}