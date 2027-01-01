/* =========================================
   VIKAS CHAVARE
   PROFESSIONAL PORTFOLIO JAVASCRIPT
========================================= */


// 1. PAGE LOADING

document.addEventListener("DOMContentLoaded", () => {

    document.body.classList.add("page-loaded");

});


// 2. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("show-menu");

        menuBtn.textContent =
            navLinks.classList.contains("show-menu") ? "✕" : "☰";

    });

}


// 3. CLOSE MOBILE MENU AFTER CLICK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show-menu");

        menuBtn.textContent = "☰";

    });

});


// 4. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".section-heading, .about-box, .skill-card, .certificate-card, .project-card, .education-card, .contact-box"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    revealElements.forEach((element, index) => {

        element.classList.add("reveal");

        element.style.transitionDelay =
            `${(index % 3) * 100}ms`;

        observer.observe(element);

    });

} else {

    revealElements.forEach(element => {

        element.classList.add("active");

    });

}


// 5. ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("section[id]");

const links = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === `#${currentSection}`) {

            link.classList.add("active-link");

        }

    });

});


// 6. BUTTON CLICK ANIMATION

const buttons = document.querySelectorAll(".btn, .nav-btn");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        button.classList.add("clicked");

        setTimeout(() => {

            button.classList.remove("clicked");

        }, 250);

    });

});


// 7. PROJECT CARD MOUSE EFFECT

const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;

        const y = event.clientY - rect.top;

        card.style.setProperty("--mouse-x", `${x}px`);

        card.style.setProperty("--mouse-y", `${y}px`);

    });

});


// 8. AUTOMATIC COPYRIGHT YEAR

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


// 9. PROFILE IMAGE CHECK

const profileImage = document.querySelector(".profile-image img");

if (profileImage) {

    profileImage.addEventListener("error", () => {

        console.error(
            "Profile image not found. Check image folder and filename."
        );

    });

}


// 10. CONSOLE WELCOME MESSAGE

console.log(
    "%c Welcome to Vikas Chavare's Portfolio! ",
    "background: #8b5cf6; color: white; font-size: 16px; padding: 10px;"
);

console.log("Software Engineer in Progress.");

// Typing Animation

const typingText = document.getElementById("typing-text");

const words = [
    "Software Engineer in Progress",
    "Python Developer",
    "AI & ML Enthusiast",
    "Future Software Engineer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeAnimation() {
    const currentWord = words[wordIndex];

    typingText.textContent = currentWord.substring(0, charIndex);

    if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(typeAnimation, 90);
    } 
    else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeAnimation, 45);
    } 
    else {
        isDeleting = !isDeleting;

        if (!isDeleting) {
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(typeAnimation, 400);
        } 
        else {
            setTimeout(typeAnimation, 1500);
        }
    }
}

if (typingText) {
    typeAnimation();
}