import { initNavigation } from './modules/navigation.js';

initNavigation();

const search = document.querySelector('[data-news-search]');
const filter = document.querySelector('[data-news-filter]');
const query = search.querySelector('input');
const categories = Array.from(filter.querySelectorAll('button'));
const result = document.querySelector('[data-news-result]');
const cards = Array.from(document.querySelectorAll('[data-news-card]'));

function normalize(text) {
    return text.toLocaleLowerCase('fa')
        .replaceAll('ي', 'ی')
        .replaceAll('ك', 'ک')
        .replace(/[\s\u200c]+/g, ' ')
        .trim();
}

function filterArticles() {
    const term = normalize(query.value);
    const category = categories.find((button) => button.getAttribute('aria-pressed') === 'true').value;
    let visible = 0;

    for (const card of cards) {
        const matchesCategory = !category || category === card.dataset.newsCard;
        card.hidden = !matchesCategory || !normalize(card.textContent).includes(term);
        if (!card.hidden) visible += 1;
    }

    result.textContent = visible ? '' : 'مطلبی پیدا نشد. عبارت جست‌وجو یا دسته‌بندی را تغییر دهید.';
}

search.addEventListener('submit', (event) => {
    event.preventDefault();
    filterArticles();
});
query.addEventListener('input', filterArticles);

function selectCategory(selected) {
    for (const button of categories) {
        button.setAttribute('aria-pressed', String(button === selected));
    }
    filterArticles();
}

for (const button of categories) {
    button.addEventListener('click', () => selectCategory(button));
}

for (const link of document.querySelectorAll('.news-suggestions a')) {
    link.addEventListener('click', () => {
        const card = document.getElementById(link.hash.slice(1));
        if (card.hidden) {
            query.value = '';
            selectCategory(categories[0]);
        }
        card.querySelector('details').open = true;
    });
}

search.hidden = false;
filter.hidden = false;
