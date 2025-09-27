// Highlight active section on scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// Animate skill bars when About section comes into view
const aboutSection = document.getElementById("about");
const skillLevels = document.querySelectorAll(".skill-level");

function animateSkills() {
    const sectionTop = aboutSection.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (sectionTop < screenHeight - 100) {
        skillLevels.forEach(skill => {
            skill.style.width = skill.getAttribute("style").replace("width: 0;", "");
        });
        window.removeEventListener("scroll", animateSkills); // run only once
    }
}

window.addEventListener("scroll", animateSkills);
// Contact form submission (basic simulation)
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    contactForm.reset();

    // Mobile Navbar Toggle
const navbarToggle = document.querySelector(".navbar-toggle");
const navMenu = document.querySelector("nav ul");

navbarToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

});
