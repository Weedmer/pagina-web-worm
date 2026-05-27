/* ============================================================
   ARCHIVO PRT — WORM FANSITE
   busqueda.js — Herramienta de búsqueda (datos embebidos)
   ============================================================ */

(function initSearch() {
    const container    = document.getElementById('search-results');
    const inputText    = document.getElementById('search-text');
    const selectClase  = document.getElementById('search-clase');
    const selectEquipo = document.getElementById('search-equipo');
    const selectAlin   = document.getElementById('search-alineacion');

    if (!container) return;

    const allPersonajes = window.PRT.getData('personajes');
    const allEquipos    = window.PRT.getData('equipos');

    /* Poblar select de equipos */
    if (selectEquipo) {
        allEquipos.forEach(e => {
            const opt = document.createElement('option');
            opt.value = e.id;
            opt.textContent = e.nombre;
            selectEquipo.appendChild(opt);
        });
    }

    renderResults(allPersonajes);
    window.hideLoader?.();

    /* Filtros en tiempo real */
    [inputText, selectClase, selectEquipo, selectAlin].forEach(el => {
        el?.addEventListener('input', applyFilters);
    });

    function applyFilters() {
        const text   = inputText?.value.trim().toLowerCase() ?? '';
        const clase  = selectClase?.value ?? '';
        const equipo = selectEquipo?.value ?? '';
        const alin   = selectAlin?.value ?? '';

        const filtered = allPersonajes.filter(p => {
            const matchText  = !text  || p.nombre.toLowerCase().includes(text) || p.alias.toLowerCase().includes(text) || p.poder.toLowerCase().includes(text);
            const matchClase = !clase || p.clasificacion.some(c => c.toLowerCase() === clase.toLowerCase());
            const matchEquip = !equipo || p.equipo === equipo;
            const matchAlin  = !alin  || p.alineacion === alin;
            return matchText && matchClase && matchEquip && matchAlin;
        });

        renderResults(filtered);
    }

    function getEquipoNombre(id) {
        return allEquipos.find(e => e.id === id)?.nombre ?? id;
    }

    function renderResults(personajes) {
        if (!personajes.length) {
            container.innerHTML = `
            <div class="error-msg">
                <div class="error-icon">🔍</div>
                <h3>SIN RESULTADOS</h3>
                <p>No hay parahumanos registrados con dichas categorías.</p>
            </div>`;
            return;
        }

        container.innerHTML = personajes.map((p, i) => {
            const badgeClass = p.alineacion === 'Héroe' ? 'badge-heroe'
                             : p.alineacion === 'Villano' ? 'badge-villano'
                             : 'badge-neutro';
            return `
            <article class="team-card fade-in"
                     style="animation-delay:${i*0.04}s"
                     onclick="window.location='personaje.html?id=${p.id}'"
                     role="link" tabindex="0"
                     aria-label="Ver ficha de ${p.alias}"
                     onkeydown="if(event.key==='Enter') window.location='personaje.html?id=${p.id}'">
                <div class="team-card-img">
                ${p.img
                    ? `<img src="../${p.img}" alt="${p.alias}" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;object-position:center top;">`
                    : `<span style="font-size:3.5rem;position:relative;z-index:1">${p.emoji || '👤'}</span>`
                }
                </div>
                <div class="team-card-body">
                    <h3 class="team-card-title">${p.alias}</h3>
                    <p class="team-card-desc" style="font-size:0.8rem;margin-bottom:4px">${p.nombre}</p>
                    <p class="team-card-desc" style="font-size:0.8rem">${p.poder.slice(0, 80)}…</p>
                    <div class="tags" style="margin-top:10px">
                        ${p.clasificacion.map(c => `<span class="tag" style="font-size:0.65rem">${c}</span>`).join('')}
                    </div>
                    <div class="team-card-footer">
                        <span class="alignment-badge ${badgeClass}">${p.alineacion}</span>
                        <span style="font-size:0.75rem;color:var(--color-text-muted)">${getEquipoNombre(p.equipo)}</span>
                    </div>
                </div>
            </article>`;
        }).join('');
    }
})();
