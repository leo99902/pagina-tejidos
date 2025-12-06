document.addEventListener('DOMContentLoaded', () => {
    console.log('main.js cargado', { href: location.href });

    const TARGET_WIDTH = 300;
    const TARGET_HEIGHT = 200;

    const patternsContainer = document.querySelector('.pattern-container');
    if (!patternsContainer) {
        console.error('Contenedor de patrones no encontrado: .pattern-container');
        // informar en la UI
        const msg = document.createElement('p');
        msg.textContent = 'Error: contenedor de la galería no encontrado.';
        msg.style.color = 'red';
        document.body.appendChild(msg);
        return;
    }

    // Mensaje de carga
    patternsContainer.innerHTML = '<p>Cargando patrones...</p>';
    console.log('Intentando cargar: data/patterns.json');

    fetch('data/patterns.json')
        .then(response => {
            console.log('Fetch response:', response.status, response.ok);
            if (!response.ok) throw new Error('HTTP ' + response.status);
            return response.json();
        })
        .then(data => {
            patternsContainer.innerHTML = ''; // limpiar mensaje
            if (!data || !Array.isArray(data.patterns) || data.patterns.length === 0) {
                patternsContainer.innerHTML = '<p>No hay patrones disponibles.</p>';
                console.warn('JSON sin patterns válidos', data);
                return;
            }

            data.patterns.forEach(pattern => {
                const patternDiv = document.createElement('div');
                patternDiv.classList.add('pattern');

                const patternImage = document.createElement('img');
                patternImage.src = pattern.image;
                patternImage.alt = pattern.description || pattern.name || 'Patrón';
                patternImage.width = TARGET_WIDTH;
                patternImage.height = TARGET_HEIGHT;
                patternImage.loading = 'lazy';
                patternImage.decoding = 'async';
                patternImage.style.objectFit = 'cover';
                patternImage.style.display = 'block';

                const patternDescription = document.createElement('p');
                patternDescription.textContent = pattern.description || '';

                patternDiv.appendChild(patternImage);
                patternDiv.appendChild(patternDescription);
                patternsContainer.appendChild(patternDiv);
            });

            console.log('Patrones cargados:', data.patterns.length);
        })
        .catch(error => {
            console.error('Error loading patterns:', error);
            patternsContainer.innerHTML = `<p style="color:red">No se pudieron cargar los patrones: ${error.message}</p>`;
        });

    // Código del modal de contacto
    const contactLink = document.getElementById('contact-link');
    const modal = document.getElementById('contact-modal');

    function openModal() {
        if (!modal) return;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        // foco opcional en el botón cerrar
        const btnClose = modal.querySelector('.modal-close');
        if (btnClose) btnClose.focus();
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        contactLink.focus();
    }

    if (contactLink && modal) {
        contactLink.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });

        // Cerrar al pulsar en elementos con data-action="close"
        modal.addEventListener('click', (e) => {
            if (e.target.closest('[data-action="close"]') || e.target.classList.contains('modal-backdrop')) {
                closeModal();
            }
        });

        // Cerrar con ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('is-open')) {
                closeModal();
            }
        });
    }

    // --- Toggle menú móvil ---
    const navToggle = document.getElementById('nav-toggle');
    const header = document.querySelector('header');
    const navList = document.getElementById('nav-list');

    if (navToggle && header) {
        navToggle.addEventListener('click', () => {
            const opened = header.classList.toggle('nav-open');
            navToggle.setAttribute('aria-expanded', String(opened));
        });

        // cerrar al hacer clic en un enlace del menú (móvil)
        if (navList) {
            navList.addEventListener('click', (e) => {
                const link = e.target.closest('a');
                if (link && header.classList.contains('nav-open')) {
                    header.classList.remove('nav-open');
                    navToggle.setAttribute('aria-expanded', 'false');
                }
            });
        }

        // cerrar con ESC
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && header.classList.contains('nav-open')) {
                header.classList.remove('nav-open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }
});