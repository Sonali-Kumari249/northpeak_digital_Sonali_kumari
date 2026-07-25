// ===========================================
// MOBILE NAVIGATION
// ===========================================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// ===========================================
// CONTACT FORM VALIDATION
// ===========================================

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
        alert("Please enter your full name.");
        return;
    }

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (phone !== "") {

        const phonePattern = /^[0-9]{10,15}$/;

        if (!phonePattern.test(phone)) {
            alert("Please enter a valid phone number.");
            return;
        }
    }

    if (message.length < 10) {
        alert("Message should contain at least 10 characters.");
        return;
    }

    alert("Thank you! Your message has been submitted successfully.");

    form.reset();

});


// ===========================================
// BACK TO TOP BUTTON
// ===========================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


// ===========================================
// SCROLL ANIMATION
// ===========================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll(
    ".card, .testimonial, .price-card, .stat-box"
).forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});


// ===========================================
// ACTIVE NAVIGATION LINK
// ===========================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active-link");

        }

    });

});


// ===========================================
// CURRENT YEAR IN FOOTER (Optional)
// ===========================================

const footerText = document.querySelector("footer p:last-child");

if (footerText) {

    const year = new Date().getFullYear();

    footerText.innerHTML =
        `© ${year} NorthPeak Digital. All Rights Reserved.`;

}


// ===========================================
// PAGE LOADED
// ===========================================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

    console.log("NorthPeak Digital website loaded successfully.");

});