import { initNavigation } from './modules/navigation.js';

initNavigation();

const assetPath = '/images/homepage/';
const hero = document.querySelector('.hero-photo');
const heroDots = [...document.querySelectorAll('.hero-actions .dots button')];
const heroImages = [
    ['hero.png', 'hero-mobile.png', 'لکسوس نقره‌ای'],
    ['vehicle.png', 'vehicle-mobile.png', 'لکسوس آبی'],
    ['news-vehicle.png', 'news-vehicle.png', 'نمای عقب خودرو'],
];

function updatePicture(picture, desktop, mobile, alt) {
    picture.querySelector('source').srcset = assetPath + mobile;
    const image = picture.querySelector('img');
    image.src = assetPath + desktop;
    image.alt = alt;
}

function updateDot(dot, selected) {
    if (selected) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
}

heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        updatePicture(hero, ...heroImages[index]);
        heroDots.forEach((item, position) => updateDot(item, position === index));
    });
});
heroDots[0].parentElement.hidden = false;

const vehicles = [
    { brand: 'لکسوس', model: 'NX', desktop: 'vehicle.png', mobile: 'vehicle.png' },
    { brand: 'لکسوس', model: 'RX', desktop: 'sale-rx.png', mobile: 'sale-rx.png' },
    { brand: 'تویوتا', model: 'RAV4', desktop: 'sale-rav4.png', mobile: 'sale-rav4.png' },
];
const vehicleTitle = document.querySelector('#vehicle-title');
const vehiclePicture = document.querySelector('.vehicle-photo');
const vehicleButtons = [...document.querySelectorAll('[data-vehicle]')];
let currentVehicle = 0;

function selectVehicle(index) {
    currentVehicle = (index + vehicles.length) % vehicles.length;
    const { brand, model, desktop, mobile } = vehicles[currentVehicle];
    const modelName = document.createElement('bdi');
    modelName.textContent = model;
    vehicleTitle.replaceChildren(brand + ' ', modelName);
    updatePicture(vehiclePicture, desktop, mobile, brand + ' ' + model);
    vehicleButtons.forEach((button) => {
        const selected = Number(button.dataset.vehicle) === currentVehicle;
        if (button.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', String(selected));
        else updateDot(button, selected);
    });
}

vehicleButtons.forEach((button) => {
    button.addEventListener('click', () => selectVehicle(Number(button.dataset.vehicle)));
});
document.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => selectVehicle(currentVehicle + Number(button.dataset.step)));
});
document.querySelector('#vehicle-picker').hidden = false;
document.querySelector('.vehicle-dots').hidden = false;

const dialog = document.querySelector('dialog');
const detailTitle = document.querySelector('#detail-title');
const detailDescription = document.querySelector('#detail-description');
const details = {
    rx: ['لکسوس RX', 'شرایط، تاریخ و اعتبار این نمونه طرح فروش در انتظار تأیید است.'],
    rav4: ['تویوتا RAV4', 'شرایط، تاریخ و اعتبار این نمونه طرح فروش در انتظار تأیید است.'],
    about: ['پاژن خودرو', 'پاژن خودرو در حوزه معرفی و عرضه خودروهای سواری وارداتی فعالیت می‌کند.'],
    service: ['خدمات پس از فروش', 'برای اطلاعات سرویس خودرو و تأمین قطعات با پاژن خودرو در ارتباط باشید.'],
};

document.querySelectorAll('[data-detail]').forEach((button) => {
    button.addEventListener('click', () => {
        const detail = button.dataset.detail;
        const [title, description] = detail === 'vehicle'
            ? [vehicleTitle.textContent, 'مشخصات فنی این خودرو در انتظار تأیید است.']
            : details[detail];
        detailTitle.textContent = title;
        detailDescription.textContent = description;
        dialog.showModal();
    });
});
dialog.querySelector('a').addEventListener('click', () => dialog.close());
