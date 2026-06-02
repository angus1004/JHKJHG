document.addEventListener("DOMContentLoaded", function () {

    const navContainer = document.querySelector(".nav-container");
    const footerContainer = document.querySelector(".footer");

    if (navContainer) {
        fetch("nav.html")
            .then(response => response.text())
            .then(data => {
                navContainer.innerHTML = data;
            });
    }

    if (footerContainer) {
        fetch("footer.html")
            .then(response => response.text())
            .then(data => {
                footerContainer.innerHTML = data;
            });
    }

});