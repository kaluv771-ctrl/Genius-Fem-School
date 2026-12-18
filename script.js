
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const backTop = document.getElementById("backTop");

// Mobile navigation
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuToggle.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// Light and dark mode
const savedTheme = localStorage.getItem("geniusFemTheme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    themeToggle.textContent = isDark ? "☀" : "☾";
    localStorage.setItem("geniusFemTheme", isDark ? "dark" : "light");
});

// Back to top
window.addEventListener("scroll", () => {
    backTop.classList.toggle("show", window.scrollY > 400);
});

backTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Contact form
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formNote.textContent = "Please complete all fields.";
        return;
    }

    // Demo enquiry: no backend or email service is connected yet.
    const subject = encodeURIComponent("Genius Fem School Website Enquiry");
    const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    // Replace with the school's real email address.
    const schoolEmail = "school@example.com";

    formNote.textContent = "Opening your email application...";
    window.location.href = `mailto:${schoolEmail}?subject=${subject}&body=${body}`;
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
