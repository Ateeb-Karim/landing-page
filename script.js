document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector(".menu-button");
    const navLinks = document.querySelector(".nav-links");

    menuButton.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        const isOpen = navLinks.getAttribute("active");
        menuButton.setAttribute("aria-expanded", isOpen);
    });
});