export function initNavigation() {
    const header = document.querySelector('.site-header');
    const toggle = header?.querySelector('.menu-toggle');
    const nav = header?.querySelector('#primary-navigation');
    const backdrop = header?.querySelector('.menu-backdrop');
    const main = document.querySelector('main');
    if (!header || !toggle || !nav || !backdrop) return;

    const mobile = window.matchMedia('(max-width: 950px)');
    let isOpen = false;

    function updateHeader() {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
    }

    function setMenu(open, restoreFocus = false) {
        isOpen = open && mobile.matches;
        header.classList.toggle('is-menu-open', isOpen);
        document.documentElement.classList.toggle('mobile-menu-open', isOpen);
        toggle.setAttribute('aria-expanded', String(isOpen));
        toggle.setAttribute('aria-label', isOpen ? 'بستن منو' : 'باز کردن منو');
        nav.inert = mobile.matches && !isOpen;
        if (main) main.inert = isOpen;
        if (restoreFocus && mobile.matches) toggle.focus({ preventScroll: true });
    }

    function syncViewport() {
        const focusWasInNav = nav.contains(document.activeElement);
        const focusWasOnToggle = document.activeElement === toggle;
        toggle.hidden = !mobile.matches;
        setMenu(false, focusWasInNav);
        if (!mobile.matches && focusWasOnToggle) {
            nav.querySelector('a[href]')?.focus({ preventScroll: true });
        }
    }

    toggle.addEventListener('click', () => setMenu(!isOpen));
    backdrop.addEventListener('click', () => setMenu(false, true));

    header.addEventListener('click', (event) => {
        if (isOpen && event.target.closest('a[href]')) setMenu(false, true);
    });

    document.addEventListener('keydown', (event) => {
        if (isOpen && event.key === 'Escape') {
            event.preventDefault();
            setMenu(false, true);
        }
    });

    mobile.addEventListener('change', syncViewport);
    window.addEventListener('scroll', updateHeader, { passive: true });

    syncViewport();
    header.classList.add('navigation-ready');
    updateHeader();
}
