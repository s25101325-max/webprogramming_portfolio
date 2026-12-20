
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Trishia's Portfolio!");

    // Get the current page
    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    // Get all navigation links
    const navLinks = document.querySelectorAll(".navbar ul li a");

    // Highlight the active page
    navLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });

});

