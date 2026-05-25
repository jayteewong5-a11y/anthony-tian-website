const cursor = document.querySelector('.cursor');

if (cursor) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    }, { passive: true });

    const hoverables = document.querySelectorAll('a, button, .tag, .letter, .job-card, .tool-chip, .visit-website');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
    });

    document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
    document.addEventListener('mouseup', () => cursor.classList.remove('clicking'));

    document.addEventListener('mouseleave', () => cursor.style.opacity = '0');
    document.addEventListener('mouseenter', () => cursor.style.opacity = '1');

    // Hide custom cursor when over the stock chart so the chart's
    // own interactive cursor takes over cleanly.
    const chartContainers = document.querySelectorAll('.chart-container');
    chartContainers.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.opacity = '0';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.opacity = '1';
        });
    });
}
