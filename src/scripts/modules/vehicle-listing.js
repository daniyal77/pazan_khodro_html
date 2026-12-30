import { initNavigation } from './navigation.js';

initNavigation();

const filters = document.querySelector('[data-filters]');
const selects = [...filters.querySelectorAll('select')];
const brands = [...filters.querySelectorAll('[data-brand-option]')];
const cards = [...document.querySelectorAll('[data-vehicle-card]')];
const count = document.querySelector('[data-result-count]');
const empty = document.querySelector('[data-empty-results]');
const number = new Intl.NumberFormat('fa-IR');

function render() {
    let visible = 0;
    for (const card of cards) {
        const matches = selects.every(({ name, value }) => !value || card.dataset[name] === value);
        card.hidden = !matches;
        if (matches) visible++;
    }

    const brand = filters.elements.namedItem('brand').value;
    for (const button of brands) {
        button.setAttribute('aria-pressed', String(button.dataset.brandOption === brand));
    }

    count.textContent = number.format(visible) + ' خودرو یافت شد';
    empty.hidden = visible !== 0;
}

function readUrl() {
    const params = new URLSearchParams(location.search);
    for (const select of selects) {
        const value = params.get(select.name);
        select.value = [...select.options].some(option => option.value === value) ? value : '';
    }
    render();
}

function updateUrl() {
    const url = new URL(location.href);
    for (const { name, value } of selects) {
        if (value) url.searchParams.set(name, value);
        else url.searchParams.delete(name);
    }
    if (url.href !== location.href) history.pushState(null, '', url);
    render();
}

filters.addEventListener('change', updateUrl);
filters.addEventListener('submit', event => event.preventDefault());
for (const button of brands) {
    button.addEventListener('click', () => {
        filters.elements.namedItem('brand').value = button.dataset.brandOption;
        updateUrl();
    });
}

for (const button of document.querySelectorAll('[data-reset-filters]')) {
    button.addEventListener('click', () => {
        filters.reset();
        updateUrl();
        if (button.closest('[data-empty-results]')) brands[0].focus();
    });
}

window.addEventListener('popstate', readUrl);
filters.hidden = false;
readUrl();
