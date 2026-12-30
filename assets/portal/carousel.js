for (const carousel of document.querySelectorAll('[data-carousel]')) {
    const slides = [...carousel.querySelectorAll('.hero-slide')];
    const dots = [...carousel.querySelectorAll('[data-slide]')];
    const dotIndicator = carousel.querySelector('.hero-dots');
    if (slides.length < 2) continue;

    let active = 0;
    const rotate = (step) => {
        slides[active].hidden = true;
        active = (active + step + slides.length) % slides.length;
        slides[active].hidden = false;
        dotIndicator?.style.setProperty('--slide-index', String(active));
        for (const [index, dot] of dots.entries()) {
            dot.setAttribute('aria-current', String(index === active));
        }
    };

    for (const button of carousel.querySelectorAll('[data-step]')) {
        button.addEventListener('click', () => rotate(Number(button.dataset.step)));
    }

    for (const dot of dots) {
        dot.addEventListener('click', () => rotate(Number(dot.dataset.slide) - active));
    }

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.setInterval(() => {
            if (!carousel.matches(':hover, :focus-within') && !document.hidden) rotate(1);
        }, 7000);
    }
}
