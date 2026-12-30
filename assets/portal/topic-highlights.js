for (const section of document.querySelectorAll('[data-topic-highlights]')) {
    const tabs = [...section.querySelectorAll('[data-topic-tab]')];
    const panels = [...section.querySelectorAll('[data-topic-panel]')];
    const links = [...section.querySelectorAll('[data-topic-link]')];

    for (const tab of tabs) {
        tab.addEventListener('click', () => {
            const selected = tab.dataset.topicTab;
            tabs.forEach((item) => item.setAttribute('aria-pressed', String(item === tab)));
            panels.forEach((panel) => { panel.hidden = panel.dataset.topicPanel !== selected; });
            links.forEach((link) => { link.hidden = link.dataset.topicLink !== selected; });
        });
    }
}
