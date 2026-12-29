import { initNavigation } from './modules/navigation.js';

initNavigation();

const brandTrack = document.querySelector('.brand-track');
const brandCopy = brandTrack.firstElementChild.cloneNode(true);
brandCopy.setAttribute('aria-hidden', 'true');
brandTrack.append(brandCopy);
brandTrack.classList.add('is-looping');

const blog = document.querySelector('.blog-section');
const blogGrid = blog.querySelector('.blog-grid');
const blogPagination = blog.querySelector('.blog-pagination');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let blogDots = [];
let blogPage = 0;
let blogDirection = 1;

function scrollToBlogPage(index) {
    const distance = blogGrid.scrollWidth - blogGrid.clientWidth;
    blogGrid.scrollTo({
        left: -distance * index / Math.max(1, blogDots.length - 1),
        behavior: reducedMotion.matches ? 'instant' : 'smooth',
    });
}

function updateBlogPagination() {
    const distance = blogGrid.scrollWidth - blogGrid.clientWidth;
    blogPage = distance > 0
        ? Math.round(-blogGrid.scrollLeft / distance * (blogDots.length - 1))
        : 0;
    blogDots.forEach((dot, index) => {
        if (index === blogPage) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
    });
}

function renderBlogPagination() {
    const columns = Number(getComputedStyle(blogGrid).getPropertyValue('--blog-columns'));
    const pages = Math.ceil(blogGrid.children.length / columns);
    if (pages === blogDots.length) return;

    blogDots = Array.from({ length: pages }, (_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `صفحهٔ ${index + 1} اخبار`);
        dot.addEventListener('click', () => scrollToBlogPage(index));
        return dot;
    });
    blogPagination.replaceChildren(...blogDots);
    blogPagination.hidden = pages < 2;
    updateBlogPagination();
}

renderBlogPagination();
new ResizeObserver(renderBlogPagination).observe(blogGrid);
blogGrid.addEventListener('scroll', updateBlogPagination, { passive: true });

window.setInterval(() => {
    if (document.hidden || reducedMotion.matches || blog.matches(':hover, :focus-within') || blogDots.length < 2) return;
    const { top, bottom } = blogGrid.getBoundingClientRect();
    if (bottom <= 0 || top >= window.innerHeight) return;
    if (blogPage >= blogDots.length - 1) blogDirection = -1;
    if (blogPage <= 0) blogDirection = 1;
    scrollToBlogPage(blogPage + blogDirection);
}, 4500);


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

const productCards = [...document.querySelectorAll('.product-grid .product-card')];
const productStages = productCards.map((card) => card.querySelector('.product-stage'));
const productPhotos = productStages.map((stage) => stage.querySelector('img'));
productStages.forEach((stage, index) => {
    const preview = document.createElement('img');
    preview.className = 'product-preview';
    preview.alt = '';
    preview.decoding = 'async';
    preview.src = productPhotos[(index + 1) % productPhotos.length].src;
    stage.append(preview);
});
const landCruiser = document.querySelector('#land-cruiser-details').content;
const heroDetails = [productCards[0], landCruiser, productCards[2]];

function openVehicle(card, vehicleImage = card.querySelector('img')) {
    const cardTitle = card.querySelector('h3').textContent;
    const photo = dialog.querySelector('img');
    photo.src = vehicleImage.currentSrc || vehicleImage.src;
    photo.width = vehicleImage.width || Number(vehicleImage.getAttribute('width'));
    photo.height = vehicleImage.height || Number(vehicleImage.getAttribute('height'));
    photo.alt = cardTitle;
    dialog.querySelector('.model-name').textContent = card.querySelector('.model-name').textContent;
    dialog.querySelector('h2').textContent = cardTitle;
    const specs = card.querySelector('.product-specs');
    const dialogSpecs = dialog.querySelector('.dialog-specs');
    dialogSpecs.replaceChildren(...Array.from(specs?.children ?? [], (spec) => spec.cloneNode(true)));
    dialogSpecs.hidden = !specs;
    dialog.showModal();
}

detailsButton.addEventListener('click', () => openVehicle(heroDetails[current], images[current]));

productCards.forEach((card) => {
    card.querySelector('.product-action').addEventListener('click', () => openVehicle(card));
});

const productControls = document.querySelector('.product-controls');
const productModels = [...productControls.querySelectorAll('.product-model')];
const productPrevious = document.querySelector('.product-previous');
const productNext = document.querySelector('.product-next');
const reduceProductMotion = matchMedia('(prefers-reduced-motion: reduce)');
let currentProduct = -1;
let productAnimations = [];

function showProduct(index) {
    const nextProduct = (index + productCards.length) % productCards.length;
    if (nextProduct === currentProduct) return;

    const previousProduct = currentProduct;
    currentProduct = nextProduct;
    productAnimations.forEach((animation) => animation.cancel());
    productAnimations = [];
    productCards.forEach((card, cardIndex) => {
        card.hidden = cardIndex !== currentProduct;
        card.inert = card.hidden;
        productModels[cardIndex].setAttribute('aria-pressed', String(cardIndex === currentProduct));
    });

    if (previousProduct !== -1 && !reduceProductMotion.matches) {
        const offset = index > previousProduct ? -80 : 80;
        const timing = { duration: 380, easing: 'ease-in-out' };
        const outgoing = productCards[previousProduct].animate([
            { opacity: 1, transform: 'translateX(0)', visibility: 'visible' },
            { opacity: 0, transform: `translateX(${-offset}px)`, visibility: 'visible' },
        ], timing);
        const incoming = productCards[currentProduct].animate([
            { opacity: 0, transform: `translateX(${offset}px)` },
            { opacity: 1, transform: 'translateX(0)' },
        ], timing);
        productAnimations = [outgoing, incoming];
    }
}

showProduct(0);
productControls.hidden = false;
productModels.forEach((button, index) => {
    button.addEventListener('click', () => showProduct(index));
});
productPrevious.addEventListener('click', () => showProduct(currentProduct - 1));
productNext.addEventListener('click', () => showProduct(currentProduct + 1));

const sections = document.querySelectorAll('.about, .products');

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.15 });

    sections.forEach((section) => {
        section.classList.add('will-reveal');
        observer.observe(section);
    });
}
