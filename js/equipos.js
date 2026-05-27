/* ============================================================
 A R*CHIVO PRT — WORM FANSITE
 equipos.js — Renderizado de equipos (datos embebidos)
 ============================================================ */

function renderTeamCards(equipos, container, limit) {
    const items = limit > 0 ? equipos.slice(0, limit) : equipos;
    const enPages = window.location.pathname.includes('/pages/');
    const base     = enPages ? '../' : '';
    const linkBase = enPages ? '' : 'pages/';

    container.innerHTML = items.map((equipo, i) => {
        const badgeClass = equipo.alineacion === 'Héroe' ? 'badge-heroe'
        : equipo.alineacion === 'Villano' ? 'badge-villano'
        : 'badge-neutro';
        return `
        <article class="team-card fade-in"
        style="animation-delay:${i * 0.07}s"
        onclick="window.location='${linkBase}equipo.html?team=${equipo.id}'"
        role="link" tabindex="0"
        aria-label="Ver detalles de ${equipo.nombre}"
        onkeydown="if(event.key==='Enter') window.location='${linkBase}equipo.html?team=${equipo.id}'">
        <div class="team-card-img">
        ${equipo.img
            ? `<img src="${base}${equipo.img}" alt="${equipo.nombre}" style="width:100%;height:100%;object-fit:cover;position:absolute;inset:0;object-position:center top;">`
            : `<span style="font-size:4rem;position:relative;z-index:1">${equipo.emoji || '◉'}</span>`
        }
        </div>
        <div class="team-card-body">
        <h3 class="team-card-title">${equipo.nombre}</h3>
        <p class="team-card-desc">${equipo.descripcion.slice(0, 120)}…</p>
        <div class="team-card-footer">
        <span class="alignment-badge ${badgeClass}">${equipo.alineacion}</span>
        <span style="font-size:0.78rem;color:var(--color-text-muted)">${equipo.ciudad}</span>
        </div>
        </div>
        </article>`;
    }).join('');
}

/* ─── HOME: equipos destacados ──────────────────────────── */
(function loadHomeTeams() {
    const container = document.getElementById('teams-grid-home');
    if (!container) return;
    const equipos = window.PRT.getData('equipos');
    renderTeamCards(equipos, container, 4);
})();

/* ─── PÁGINA EQUIPOS: todos ─────────────────────────────── */
(function loadAllTeams() {
    const container = document.getElementById('teams-grid-all');
    if (!container) return;
    const equipos = window.PRT.getData('equipos');
    renderTeamCards(equipos, container, 0);
    window.hideLoader?.();
})();

/* ─── DETALLE DE EQUIPO ─────────────────────────────────── */
(function loadTeamDetail() {
    const container = document.getElementById('team-detail');
    if (!container) return;

    const params  = new URLSearchParams(window.location.search);
    const teamId  = params.get('team');

    if (!teamId) { window.PRT.showError(container, 'notfound'); window.hideLoader?.(); return; }

    const equipos    = window.PRT.getData('equipos');
    const personajes = window.PRT.getData('personajes');
    const equipo     = equipos.find(e => e.id === teamId);

    if (!equipo) { window.PRT.showError(container, 'notfound'); window.hideLoader?.(); return; }

    document.title = `${equipo.nombre} — Archivo PRT | Worm`;

    const badgeClass = equipo.alineacion === 'Héroe' ? 'badge-heroe'
    : equipo.alineacion === 'Villano' ? 'badge-villano'
    : 'badge-neutro';

    const miembros = personajes.filter(p => equipo.miembros?.includes(p.id));

    container.innerHTML = `
    <div class="team-detail fade-in">
    <div class="team-detail-header">
    <div class="team-detail-emblem">
    ${equipo.img
        ? `<img src="../${equipo.img}" alt="${equipo.nombre}" style="width:120px;height:120px;object-fit:cover;border-radius:var(--border-radius);border:2px solid rgba(255,213,43,0.3);">`
        : equipo.emoji || '◉'
    }
    </div>
    <div class="team-detail-info">
    <span class="page-tag">// EXPEDIENTE DE EQUIPO</span>
    <h1 class="page-title">${equipo.nombre}</h1>
    <p class="page-desc">${equipo.descripcion}</p>
    <div class="tags" style="margin-top:16px">
    <span class="alignment-badge ${badgeClass}">${equipo.alineacion}</span>
    <span class="tag">📍 ${equipo.ciudad}</span>
    <span class="tag">🏷 ${equipo.afiliacion}</span>
    </div>
    </div>
    </div>
    <div class="info-block" style="margin:32px 0">
    <div class="info-block-title">Datos operativos</div>
    <div class="info-row"><span class="label">Ciudad de operaciones</span><span class="value">${equipo.ciudad}</span></div>
    <div class="info-row"><span class="label">Afiliación</span><span class="value">${equipo.afiliacion}</span></div>
    <div class="info-row"><span class="label">Alineación</span><span class="value">${equipo.alineacion}</span></div>
    <div class="info-row"><span class="label">Miembros registrados</span><span class="value">${equipo.miembros?.length ?? 0}</span></div>
    </div>
    ${miembros.length > 0 ? `
        <div class="section-tag" style="margin-bottom:20px">// MIEMBROS REGISTRADOS</div>
        <div class="teams-grid">
        ${miembros.map(p => `
            <article class="team-card"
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
            <p class="team-card-desc" style="font-size:0.8rem">${p.nombre}</p>
            <div class="tags" style="margin-top:8px">
            ${p.clasificacion.map(c => `<span class="tag" style="font-size:0.65rem">${c}</span>`).join('')}
            </div>
            </div>
            </article>`).join('')}
            </div>` : '<p style="color:var(--color-text-muted)">Sin miembros registrados en la base de datos.</p>'}
            <div style="margin-top:40px">
            <a href="equipos.html" class="btn btn-ghost">← Volver a equipos</a>
            </div>
            </div>`;

            window.hideLoader?.();
})();
