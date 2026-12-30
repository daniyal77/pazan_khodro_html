import '../styles/main.css';

const controls = document.querySelector('.hero-controls');
const buttons = [...controls.querySelectorAll('.slide-button')];
const images = [...document.querySelectorAll('.hero-media img')];
const modelName = document.querySelector('.hero-copy .model-name');
const title = document.querySelector('.hero-copy h1');
const detailsButton = document.querySelector('.hero-link');
const dialog = document.querySelector('.vehicle-dialog');
let current = 0;

function showSlide(index) {
    const next = (index + buttons.length) % buttons.length;
    if (next === current) return;

    buttons[current].setAttribute('aria-pressed', 'false');
    images[current].classList.remove('is-current');
    current = next;

    const button = buttons[current];

    button.setAttribute('aria-pressed', 'true');
    images[current].classList.add('is-current');
    modelName.textContent = button.dataset.model;
    title.textContent = button.dataset.title;
}

buttons.forEach((button, index) => {
    button.addEventListener('click', () => showSlide(index));
});

controls.querySelector('.previous').addEventListener('click', () => showSlide(current - 1));
controls.querySelector('.next').addEventListener('click', () => showSlide(current + 1));

controls.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    showSlide(current + (event.key === 'ArrowLeft' ? 1 : -1));
    buttons[current].focus();
});

detailsButton.addEventListener('click', () => {
    const photo = dialog.querySelector('img');
    photo.src = images[current].currentSrc || images[current].src;
    photo.alt = title.textContent;
    dialog.querySelector('.model-name').textContent = modelName.textContent;
    dialog.querySelector('h2').textContent = title.textContent;
    dialog.showModal();
});

const about = document.querySelector('.about');

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        about.classList.add('is-revealed');
        observer.disconnect();
    }, { threshold: 0.15 });

    about.classList.add('will-reveal');
    observer.observe(about);
}
