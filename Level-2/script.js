const hamburgerBtn = document.querySelector(".hamburger-btn");
const navLinks = document.getElementById("nav-links");

const solarSection = document.querySelector(".solar-section");
const solarLabel = solarSection.querySelector(".solar-label");
const solarHeading = solarSection.querySelector(".solar-heading");
const solarDescription = solarSection.querySelector(".solar-description");
const solarCards = solarSection.querySelectorAll(".solar-card");

hamburgerBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    hamburgerBtn.setAttribute("aria-expanded", isOpen);
    hamburgerBtn.textContent = isOpen ? "✕" : "☰";
});

// Close the menu after choosing a section
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    hamburgerBtn.setAttribute("aria-expanded", "false");
    hamburgerBtn.textContent = "☰";
    });
});

// Change theme on button click
const themeBtns = document.querySelectorAll(".theme");

themeBtns.forEach((themeBtn) => {
    themeBtn.addEventListener("click", () => {
        const isChanged = document.body.classList.toggle("alternate-theme");

        themeBtns.forEach((btn) => {
            btn.textContent = isChanged
                ? "Restore Atmosphere ⚆_⚆"
                : "Change Atmosphere ⚆_⚆";
        });
    });
});

