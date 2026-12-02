// ================================
// Instant hover tooltip for the GitHub contribution heatmap
// ================================
(function () {
    function initHeatmapTooltip() {
        const container = document.querySelector('.hero-heatmap');
        if (!container) return;
        const tooltip = container.querySelector('.heatmap-tooltip');
        if (!tooltip) return;

        function show(cell) {
            const text = cell.getAttribute('data-tip');
            if (!text) return;

            tooltip.textContent = text;
            tooltip.classList.add('is-visible');
            tooltip.setAttribute('aria-hidden', 'false');

            const cardRect = container.getBoundingClientRect();
            const cellRect = cell.getBoundingClientRect();
            const tipRect = tooltip.getBoundingClientRect();

            const centerX = cellRect.left - cardRect.left + cellRect.width / 2;
            const halfW = tipRect.width / 2;
            const pad = 8;
            const clampedX = Math.max(halfW + pad, Math.min(cardRect.width - halfW - pad, centerX));
            const topY = cellRect.top - cardRect.top - tipRect.height - 8;

            tooltip.style.left = `${clampedX}px`;
            tooltip.style.top = `${topY}px`;
        }

        function hide() {
            tooltip.classList.remove('is-visible');
            tooltip.setAttribute('aria-hidden', 'true');
        }

        container.addEventListener('mouseover', (e) => {
            const cell = e.target.closest('.gh-cell');
            if (cell) show(cell);
        });

        container.addEventListener('mouseout', (e) => {
            if (e.target.closest('.gh-cell')) hide();
        });

        container.addEventListener('scroll', hide, true);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeatmapTooltip);
    } else {
        initHeatmapTooltip();
    }
})();
