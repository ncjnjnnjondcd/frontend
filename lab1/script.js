document.addEventListener('DOMContentLoaded', () => {
    const seventhEl = document.getElementById('seven');
    const eighthEl = document.querySelector('#eight');

    if (seventhEl) {
        seventhEl.addEventListener('click', () => {
            seventhEl.classList.toggle('active-seven');
        });
    }

    if (eighthEl) {
        eighthEl.addEventListener('click', () => {
            eighthEl.classList.toggle('active-eight');
        });
    }

    const imgContainer = document.getElementById('img_container');
    const btnAdd = document.getElementById('btn_add');
    const btnDelete = document.getElementById('btn_delete');
    const btnZoomIn = document.getElementById('btn_zoom_in');
    const btnZoomOut = document.getElementById('btn_zoom_out');

    const defaultWidth = 250;
    const step = 40;
    const minWidth = 80;

    btnAdd.addEventListener('click', () => {
        if (!document.getElementById('city')) {
            const link = document.createElement('a');
            link.href = 'https://uk.wikipedia.org/wiki/%D0%A4%D0%B0%D0%B9%D0%BB:Sofia_111.jpg';
            link.target = '_blank';
            link.rel = 'noopener noreferrer';

            const img = document.createElement('img');
            img.id = 'city';
            img.src = 'Sofia_111.jpg';
            img.alt = 'Софія';
            img.width = defaultWidth;

            link.appendChild(img);
            imgContainer.appendChild(link);
        }
    });

    btnZoomIn.addEventListener('click', () => {
        const img = document.getElementById('city');
        if (img) {
            img.removeAttribute('height');
            img.width = img.width + step;
        }
    });

    btnZoomOut.addEventListener('click', () => {
        const img = document.getElementById('city');
        if (img && img.width > minWidth) {
            img.removeAttribute('height');
            img.width = Math.max(minWidth, img.width - step);
        }
    });

    btnDelete.addEventListener('click', () => {
        const img = document.getElementById('city');
        if (img) {
            const parentLink = img.closest('a');
            if (parentLink) {
                parentLink.remove();
            } else {
                img.remove();
            }
        }
    });
});