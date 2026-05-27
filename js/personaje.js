/* ============================================================
   ARCHIVO PRT — WORM FANSITE
   personaje.js — Dossier de personaje (datos embebidos)
   ============================================================ */

(function loadCharacterDetail() {
    const container = document.getElementById('char-detail');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const charId = params.get('id');

    if (!charId) { window.PRT.showError(container, 'notfound'); window.hideLoader?.(); return; }

    const personajes = window.PRT.getData('personajes');
    const equipos    = window.PRT.getData('equipos');
    const personaje  = personajes.find(p => p.id === charId);

    if (!personaje) { window.PRT.showError(container, 'notfound'); window.hideLoader?.(); return; }

    document.title = `${personaje.alias} — Archivo PRT | Worm`;

    const equipo     = equipos.find(e => e.id === personaje.equipo);
    const badgeClass = personaje.alineacion === 'Héroe' ? 'badge-heroe'
                     : personaje.alineacion === 'Villano' ? 'badge-villano'
                     : 'badge-neutro';

    const companions = equipo
        ? personajes.filter(p => p.equipo === personaje.equipo && p.id !== personaje.id).slice(0, 4)
        : [];

    container.innerHTML = `
    <div class="char-dossier fade-in">
        <aside class="char-portrait">
        <div class="char-avatar" style="${personaje.img ? 'padding:0;overflow:hidden;' : ''}">
        ${personaje.img
            ? `<img src="../${personaje.img}?v=${Date.now()}" alt="${personaje.alias}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;object-position:center top;">`
            : personaje.emoji || '👤'
        }
        </div>
            <div class="char-name">${personaje.alias}</div>
            <div class="char-alias">${personaje.nombre}</div>
            <div class="alignment-badge ${badgeClass}" style="display:inline-block;margin-top:12px">${personaje.alineacion}</div>
            <div style="margin-top:24px;text-align:left">
                <div class="info-block-title">Clasificaciones</div>
                <div class="tags" style="justify-content:center">
                    ${personaje.clasificacion.map(c => `<span class="tag">${c}</span>`).join('')}
                </div>
            </div>
            ${equipo ? `
            <div style="margin-top:20px;text-align:left">
                <div class="info-block-title">Equipo</div>
                <a href="equipo.html?team=${equipo.id}"
                   style="display:flex;align-items:center;gap:8px;color:var(--color-text);font-size:0.88rem;padding:8px;border-radius:var(--border-radius);background:var(--color-bg-secondary);border:1px solid var(--color-border)">
                    <span style="font-size:1.4rem">${equipo.emoji || '◉'}</span>
                    <span>${equipo.nombre}</span>
                </a>
            </div>` : ''}
        </aside>

        <main class="char-info">
            <div class="page-tag">// EXPEDIENTE DEL PRT — NIVEL 4</div>
            <div class="info-block">
                <div class="info-block-title">Datos de registro</div>
                <div class="info-row"><span class="label">Nombre civil</span><span class="value">${personaje.nombre}</span></div>
                <div class="info-row"><span class="label">Alias operativo</span><span class="value" style="color:var(--color-primary)">${personaje.alias}</span></div>
                <div class="info-row"><span class="label">Alineación</span><span class="value">${personaje.alineacion}</span></div>
                <div class="info-row"><span class="label">Afiliación</span><span class="value">${equipo?.nombre ?? 'Independiente'}</span></div>
            </div>
            <div class="info-block">
                <div class="info-block-title">Análisis de poder</div>
                <p style="color:var(--color-text);font-size:0.92rem;line-height:1.7;margin-bottom:16px">${personaje.poder}</p>
                <div class="tags">${personaje.clasificacion.map(c => `<span class="tag">${c}</span>`).join('')}</div>
            </div>
            <div class="info-block">
                <div class="info-block-title">Perfil operativo</div>
                <p style="color:var(--color-text-muted);font-size:0.9rem;line-height:1.8">${personaje.descripcion}</p>
            </div>
            ${companions.length ? `
            <div class="info-block">
                <div class="info-block-title">Otros miembros del equipo</div>
                <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:8px">
                    ${companions.map(c => `
                    <a href="personaje.html?id=${c.id}"
                       style="display:flex;align-items:center;gap:8px;padding:10px 14px;background:var(--color-bg-secondary);border:1px solid var(--color-border);border-radius:var(--border-radius);color:var(--color-text);font-size:0.85rem;transition:border-color var(--transition)"
                       onmouseover="this.style.borderColor='rgba(255,213,43,0.35)'"
                       onmouseout="this.style.borderColor='var(--color-border)'">
                        <span style="font-size:1.4rem">${c.emoji || '👤'}</span>
                        <span>${c.alias}</span>
                    </a>`).join('')}
                </div>
            </div>` : ''}
            <div style="margin-top:8px">
                <a href="busqueda.html" class="btn btn-ghost">← Volver a la búsqueda</a>
            </div>
        </main>
    </div>`;

    window.hideLoader?.();
})();
