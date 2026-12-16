const tables = document.querySelectorAll('.mapping-table');

tables.forEach(table => {
    table.addEventListener('click', (e) => {
        const cell = e.target.closest('td');
        if (!cell || cell.closest('tr').classList.contains('row-category')) {
            return;
        }

        let textToCopy = '';
        if (cell.dataset.copy !== undefined) {
            textToCopy = cell.dataset.copy;
        } else {
            const clone = cell.cloneNode(true);
            clone.querySelectorAll('.tooltiptext').forEach(el => el.remove());
            textToCopy = clone.innerText.trim();
        }

        if (!textToCopy) {
            return;
        }

        navigator.clipboard.writeText(textToCopy).then(() => {
            const originalBg = cell.style.backgroundColor;
            cell.style.backgroundColor = 'var(--color-accent)';
            setTimeout(() => {
                cell.style.backgroundColor = originalBg;
            }, 400);
        }).catch(err => {
            console.error('Clipboard action failed', err);
        });
    });
});
