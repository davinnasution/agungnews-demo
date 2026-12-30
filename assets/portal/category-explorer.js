for (const explorer of document.querySelectorAll('[data-category-explorer]')) {
    const tabs = [...explorer.querySelectorAll('[data-category-tab]')];
    const panels = [...explorer.querySelectorAll('[data-category-panel]')];
    const links = [...explorer.querySelectorAll('[data-category-link]')];

    const updateActive = (panel) => {
        const track = panel.querySelector('.category-track');
        const dots = [...panel.querySelectorAll('[data-category-dots] button')];
        if (!dots.length) return;
        let active = 0;
        for (const [index, dot] of dots.entries()) {
            if (Math.abs(Number(dot.dataset.position) - track.scrollLeft) <
                Math.abs(Number(dots[active].dataset.position) - track.scrollLeft)) active = index;
        }
        dots.forEach((dot, index) => dot.setAttribute('aria-current', String(index === active)));
    };

    const buildDots = (panel) => {
        const track = panel.querySelector('.category-track');
        const navigation = panel.querySelector('[data-category-dots]');
        const cards = [...track.querySelectorAll('.news-card')];
        if (!track.clientWidth || !cards.length) return;
        const cardWidth = cards[0].getBoundingClientRect().width;
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const perPage = Math.max(1, Math.floor((track.clientWidth + gap + 1) / (cardWidth + gap)));
        const maxScroll = track.scrollWidth - track.clientWidth;
        const positions = [];
        for (let index = 0; index < cards.length; index += perPage) {
            const position = Math.min(index * (cardWidth + gap), maxScroll);
            if (position >= 0 && (!positions.length || position - positions.at(-1) > 1)) positions.push(position);
        }
        navigation.replaceChildren();
        if (positions.length < 2) return;
        positions.forEach((position, index) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.dataset.position = String(position);
            dot.setAttribute('aria-label', 'Halaman berita ' + (index + 1));
            dot.addEventListener('click', () => {
                const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                track.scrollTo({ left: position, behavior: reducedMotion ? 'instant' : 'smooth' });
            });
            navigation.append(dot);
        });
        updateActive(panel);
    };

    for (const tab of tabs) {
        tab.addEventListener('click', () => {
            for (const item of tabs) item.setAttribute('aria-pressed', String(item === tab));
            for (const link of links) link.hidden = link.dataset.categoryLink !== tab.dataset.categoryTab;
            for (const panel of panels) {
                panel.hidden = panel.dataset.categoryPanel !== tab.dataset.categoryTab;
                if (!panel.hidden) buildDots(panel);
            }
        });
    }

    for (const panel of panels) {
        panel.querySelector('.category-track').addEventListener('scroll', () => updateActive(panel), { passive: true });
        if (!panel.hidden) buildDots(panel);
    }

    window.addEventListener('resize', () => {
        for (const panel of panels) {
            if (!panel.hidden) buildDots(panel);
        }
    });
}
