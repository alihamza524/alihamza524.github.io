// ============================================
// Ali Hamza - Portfolio Scripts
// ============================================

// --- Typewriter Effect ---
const typewriterTexts = [
    "Product Manager",
    "AI Developer",
    "AI/ML Engineer",
    "Software Engineer",
    "Coding Instructor"
];

let textIndex = 0, charIndex = 0, isDeleting = false;
const typewriterEl = document.getElementById("typewriter");

function typewrite() {
    const currentText = typewriterTexts[textIndex];
    if (isDeleting) {
        typewriterEl.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterEl.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    let speed = isDeleting ? 40 : 80;
    if (!isDeleting && charIndex === currentText.length) {
        speed = 2000; isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typewriterTexts.length;
        speed = 400;
    }
    setTimeout(typewrite, speed);
}
typewrite();

// --- Navbar Scroll ---
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});

// --- Active Nav Link ---
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");
function updateActiveLink() {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");
        if (scrollPos >= top && scrollPos < top + height) {
            navLinks.forEach(l => l.classList.remove("active"));
            const active = document.querySelector(`.nav-link[href="#${id}"]`);
            if (active) active.classList.add("active");
        }
    });
}
window.addEventListener("scroll", updateActiveLink);
updateActiveLink();

// --- Mobile Nav ---
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
});
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navToggle.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

// --- Scroll Animations ---
const animateEls = document.querySelectorAll(
    ".section-title, .about-grid, .skills-wrap, .tl-item, .proj-card, .research-card, .cert-card, .vol-card, .contact-cards"
);
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("animate-in");
    });
}, { threshold: 0.08, rootMargin: "0px 0px -40px 0px" });
animateEls.forEach(el => observer.observe(el));

// --- Smooth Scroll ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) target.scrollIntoView({ behavior: "smooth" });
    });
});
