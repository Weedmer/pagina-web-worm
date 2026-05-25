
/* ============================================================
 A R*CHIVO PRT — WORM FANSITE
 galeria.js — Vista previa de galería en el home
 ============================================================ */

(function loadGalleryPreview() {
    const container = document.getElementById('gallery-preview');
    if (!container) return;

    // Estas son las mismas imágenes que están en galeria.html
    // Actualizá "img" con las rutas reales cuando tengas las imágenes
    const items = [
    { img: 'img/galeria/BrocktonBay.jpeg',         label: 'Brockton Bay' },
    { img: 'img/galeria/Boardwalk.jpeg',            label: 'Boardwalk' },
    { img: 'img/galeria/SedePRT.jpeg',              label: 'Sede PRT' },
    { img: 'img/galeria/BatallaEndbringer.jpeg',    label: 'Batalla Endbringer' },
    { img: 'img/galeria/Echidna.jpeg',              label: 'Echidna' },
    { img: 'img/galeria/Secuelas.jpeg',             label: 'Secuelas' },
    { img: 'img/galeria/GuaridaUndersiders.jpeg',   label: 'Guarida Undersiders' },
    { img: 'img/galeria/BaseCoil.jpeg',             label: 'Base Coil' },
    { img: 'img/galeria/Ellisburg.jpeg',            label: 'Ellisburg' },
    { img: 'img/galeria/LockerIncident.jpeg',       label: 'Locker Incident' },
    { img: 'img/galeria/MañanaDorada.jpeg',         label: 'Mañana Dorada' },
    { img: 'img/galeria/Eden.jpeg',                 label: 'Eden' },
];
    const base = window.location.pathname.includes('/pages/') ? '' : 'pages/';
    const imgBase = window.location.pathname.includes('/pages/') ? '../' : '';

    container.innerHTML = items.slice(0, 3).map((item, i) => `
<a href="${base}galeria.html"
   class="gallery-item fade-in"
   style="animation-delay:${i * 0.05}s"
   aria-label="Galería — ${item.label}">
    <div style="position:absolute;inset:0;overflow:hidden;">
        <img src="${imgBase}${item.img}"
             alt="${item.label}"
             style="width:100%;height:100%;object-fit:cover;">
    </div>
    <div class="gallery-overlay">
        <span style="font-family:var(--font-exo);font-size:0.7rem;letter-spacing:0.1em;color:var(--color-primary)">${item.label}</span>
    </div>
</a>`).join('');
})();
