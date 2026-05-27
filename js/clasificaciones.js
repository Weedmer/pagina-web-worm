
/* ============================================================
   ARCHIVO PRT — WORM FANSITE
   clasificaciones.js — Datos embebidos, sin fetch
   ============================================================ */
 
/* ─── Detecta si estamos en /pages/ o en raíz ─────────── */
function getBase() {
    return window.location.pathname.includes('/pages/') ? '' : 'pages/';
}
 
/* ─── Genera la URL de detalle de una clasificación ──────
   Usa el campo "id" si existe, o el nombre en minúsculas    */
function getClaseURL(c) {
    const id   = c.id || c.nombre.toLowerCase();
    const base = getBase();
    return `${base}clasificacion.html?id=${encodeURIComponent(id)}`;
}
 
/* ─── HOME: preview (cards pequeños) ─────────────────── */
(function loadClassificationsPreview() {
    const container = document.getElementById('classifications-preview');
    if (!container) return;
 
    const clases = window.PRT.getData('clasificaciones');
 
    container.innerHTML = clases.map((c, i) => `
    <article class="class-card fade-in"
             style="animation-delay:${i * 0.05}s"
             onclick="window.location='${getClaseURL(c)}'"
             role="link"
             tabindex="0"
             aria-label="Ver clasificación ${c.nombre}"
             onkeydown="if(event.key==='Enter') window.location='${getClaseURL(c)}'">
        <span class="class-icon">${c.emoji}</span>
        <div class="class-name">${c.nombre.toUpperCase()}</div>
        <p class="class-desc">${c.descripcion.slice(0, 70)}…</p>
    </article>`).join('');
})();
 
/* ─── PÁGINA CLASIFICACIONES: grid completo ──────────── */
(function loadAllClassifications() {
    const container = document.getElementById('classifications-all');
    if (!container) return;
 
    const clases = window.PRT.getData('clasificaciones');
 
    container.innerHTML = clases.map((c, i) => `
    <article class="class-card-full fade-in"
             style="animation-delay:${i * 0.05}s; cursor:pointer"
             onclick="window.location='${getClaseURL(c)}'"
             role="link"
             tabindex="0"
             aria-label="Ver clasificación ${c.nombre}"
             onkeydown="if(event.key==='Enter') window.location='${getClaseURL(c)}'">
 
        <div class="class-card-full-header" style="border-left:3px solid ${c.color}">
            <span class="class-icon-lg">${c.emoji}</span>
            <div>
                <div class="class-name" style="font-size:1rem;color:${c.color}">
                    ${c.nombre.toUpperCase()}
                </div>
                <div style="font-size:0.72rem;color:var(--color-text-muted);font-family:var(--font-exo);letter-spacing:0.1em">
                    CLASIFICACIÓN PRT
                </div>
            </div>
        </div>
 
        <p class="class-full-desc">${c.descripcion}</p>
 
        ${c.ejemplos?.length ? `
        <div style="margin-top:12px">
            <div style="font-family:var(--font-exo);font-size:0.68rem;letter-spacing:0.15em;
                        color:var(--color-text-muted);text-transform:uppercase;margin-bottom:8px">
                Ejemplos conocidos
            </div>
            <div class="tags">
                ${c.ejemplos.map(e =>
                    `<span class="tag" style="border-color:${c.color}40;color:${c.color}">${e}</span>`
                ).join('')}
            </div>
        </div>` : ''}
 
        <!-- Indicador "ver más" -->
        <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--color-border);
                    display:flex;align-items:center;justify-content:flex-end;gap:6px;
                    font-family:var(--font-exo);font-size:0.65rem;letter-spacing:0.15em;
                    text-transform:uppercase;color:${c.color};opacity:0.7">
            Ver detalle completo
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" stroke-width="2.5">
                <polyline points="9,6 15,12 9,18"></polyline>
            </svg>
        </div>
 
    </article>`).join('');
 
    window.hideLoader?.();
})();