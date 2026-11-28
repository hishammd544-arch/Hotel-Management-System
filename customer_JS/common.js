(function () {
    let user = null;
    try { user = JSON.parse(localStorage.getItem("hmsCurrentUser")); } catch (e) { user = null; }
    if (!user || String(user.role).toLowerCase() !== "customer") {
        window.location.href = "login.html";
    }
})();

document.addEventListener("DOMContentLoaded", function () {
    let user = null;
    try { user = JSON.parse(localStorage.getItem("hmsCurrentUser")); } catch (error) { user = null; }
    const profileName = document.querySelectorAll(".profile span");
    if (user && user.name) { profileName.forEach(item => { item.textContent = user.name; }); }
});