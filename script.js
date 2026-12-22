// =====================================
// DARK / LIGHT THEME
// =====================================

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolio-theme");

const prefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
).matches;

let currentTheme = savedTheme || (
    prefersDark ? "dark" : "light"
);

function applyTheme(theme) {

    currentTheme = theme;

    if (theme === "dark") {

        document.documentElement.setAttribute(
            "data-theme",
            "dark"
        );

        themeToggle.textContent = "LIGHT";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );

    } else {

        document.documentElement.removeAttribute(
            "data-theme"
        );

        themeToggle.textContent = "DARK";

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
    }

    localStorage.setItem("portfolio-theme", theme);
}


// Apply saved theme
applyTheme(currentTheme);


// Change theme on button click
themeToggle.addEventListener("click", () => {

    const newTheme =
        currentTheme === "light" ? "dark" : "light";

    applyTheme(newTheme);

});


// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


// Close navigation after clicking a link
const navigationItems = document.querySelectorAll(
    ".nav-links a"
);

navigationItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealElements = document.querySelectorAll(".reveal");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (reducedMotion) {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

} else {

    const observer = new IntersectionObserver(
        (entries, observerInstance) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observerInstance.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {
        observer.observe(element);
    });

}


// =====================================
// AUTOMATIC COPYRIGHT YEAR
// =====================================

document.getElementById("year").textContent =
    new Date().getFullYear();