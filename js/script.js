const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');
const hero = document.getElementById('hero');

menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');

    menuButton.innerHTML = isOpen ? '✕' : '☰';
    menuButton.setAttribute('aria-expanded', isOpen);

    hero.classList.toggle('expanded', isOpen);
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
            navLinks.classList.remove('open');
            menuButton.innerHTML = "☰";
            hero.classList.remove('expanded');
        }
    });
});

const contactForm = document.getElementById('contact-form');
const messageDiv = document.getElementById('form-message');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    if (name === "" || email === "") {
        messageDiv.textContent = "Please fill out all required fields.";
        messageDiv.style.color = "red";
        return;
    }

    messageDiv.textContent = "Thank you! I will contact you soon.";
    messageDiv.style.color = "green";

    contactForm.reset();
});

