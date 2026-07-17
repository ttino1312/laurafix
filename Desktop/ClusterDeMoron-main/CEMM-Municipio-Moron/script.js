/*! script.js — Complete, cleaned and restored
    - Loader, Nav, Reveal, Scrollspy, Empresas generation, Filters,
      Open/Close tarjeta (Floating Modal), Ofertas accordion,
      "Ver empresas" buttons, Mini-menu, Theme toggle, Blog dynamic loader
    - Defensive: avoids writing inline styles that force colors/positions
*/

(function () {
  /* ----------------- Loader (immediate) ----------------- */
  const loader = document.getElementById('app-loader');
  const bar = document.querySelector('.loader-progress__bar');
  const percLabel = document.getElementById('loader-perc');
  if (loader && bar && percLabel) {
    const SHOW_MS = 1000;
    let target = 0, shown = 0;
    const estTimer = setInterval(() => { target = Math.min(95, target + 5); }, 90);
    window.addEventListener('load', () => { target = 100; });
    (function tick(){
      shown += (target - shown) * 0.14;
      const pct = Math.round(shown);
      try { bar.style.width = pct + '%'; } catch(e){}
      percLabel.textContent = pct;
      requestAnimationFrame(tick);
    })();
    setTimeout(() => {
      clearInterval(estTimer);
      target = 100;
      document.body.classList.add('is-ready');
      loader.classList.add('hidden');
      setTimeout(()=> { try { loader.remove(); } catch(e){} }, 550);
    }, SHOW_MS);
  }
})();


document.addEventListener('DOMContentLoaded', function() {

  /* ----------------- NAV TOGGLE (CON AUTOCIERRE) ----------------- */
  (function(){
    const btn = document.querySelector('.nav-toggle');
    const nav = document.getElementById('main-nav');
    
    if (btn && nav) {
      // 1. Abrir/Cerrar con el botón
      btn.addEventListener('click', ()=> {
        const open = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      // 2. Cerrar si se clickea afuera del menú (para desktop, aunque en mobile no aplica)
      document.addEventListener('click', (e) => {
        if (!nav.contains(e.target) && !btn.contains(e.target)) {
          if (nav.classList.contains('open')) {
            nav.classList.remove('open');
            btn.setAttribute('aria-expanded','false');
          }
        }
      });

      // 3. NUEVO: Cerrar si se clickea un link dentro del menú (para mobile)
      nav.addEventListener('click', (e) => {
        // Si el elemento clickeado es un link de navegación
        if (e.target.classList.contains('nav-link')) {
          if (nav.classList.contains('open')) {
            nav.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
          }
        }
      });
    }
  })();
  
  /* ----------------- Mini Menu Toggle (FIX: Added missing click handler) ----------------- */
  (function(){
    const miniMenu = document.getElementById('mini-menu');
    const miniToggle = document.querySelector('.mini-toggle');
    if (miniMenu && miniToggle) {
      miniToggle.addEventListener('click', function(e){
        e.stopPropagation();
        miniMenu.classList.toggle('open');
        miniToggle.setAttribute('aria-expanded', miniMenu.classList.contains('open') ? 'true' : 'false');
      });
      // Close on outside click/scroll
      document.addEventListener('click', (e) => {
        if (miniMenu.classList.contains('open') && !miniMenu.contains(e.target)) {
          miniMenu.classList.remove('open');
          miniToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  })();


  /* ----------------- Reveal animations ----------------- */
  (function() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          setTimeout(() => el.classList.add('in'), delay);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  })();


  /* ----------------- Scrollspy ----------------- */
  (function() {
    // OBSERVACIÓN: Se cambió 'ofertas' por 'rubros' en la navegación 
    const map = { presentacion:'Presentación', ofertas:'Rubros', empresas:'Empresas', contacto:'Contacto', vinculate:'Vinculate', blog: 'Blog' };
    const links = [...document.querySelectorAll('.nav a')];
    const spy = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const id = entry.target.id;
        if (entry.isIntersecting && map[id]) {
          links.forEach(l => l.classList.remove('active'));
          // Busca por texto porque 'Rubros' y 'Empresas' son diferentes a sus IDs
          const linkText = map[id] === 'Rubros' ? 'Rubros' : map[id];
          const current = links.find(l => l.textContent.trim() === linkText);
          if (current) current.classList.add('active');
        }
      });
    }, { threshold: 0.25 });
    Object.keys(map).forEach(id => {
      const sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
  })();


  /* ----------------- Section animations (mission/vision) ----------------- */
  (function(){
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          sectionObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('.reveal-animation').forEach(el => sectionObserver.observe(el));
  })();


  /* ----------------- Sector cards entrance ----------------- */
  (function(){
    const sectorCards = document.querySelectorAll('.sector-card');
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => entry.target.classList.add('animated'), index * 100);
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    sectorCards.forEach(card => cardObserver.observe(card));
  })();


  /* ================== Empresas: generation + filters (RECREADO PARA MODAL FLOTANTE) ================== */
  const CATEGORIA_TO_CHIP = {
    "Servicios de Ingeniería y Consultoría": "ingenieria",
    "Equipos y Componentes Industriales": "equipos", 
    // FIX: Nueva categoría añadida para el filtro de Equipos (45)
    "Equipos e Insumos Industriales": "equipos",
    "Tecnologías y Automatización": "tecnologia",
    "Seguridad y Medio Ambiente": "seguridad",
    "Logística y Servicios de Apoyo": "logistica",
    "default": "equipos"
  };

  function safeUrl(h){ if(!h) return ''; h = String(h).trim(); if(!/^https?:\/\//i.test(h)) h = 'https://' + h; return h; }
  function escAttr(s){ if(!s && s !== 0) return ''; return String(s).replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function generarTarjetaEmpresa(empresa, id){
    // Permite categorías múltiples (separadas por coma) para el mapeo a chips.
    const chipKeys = (empresa.categoria || "default").split(',').map(c => c.trim()).map(c => CATEGORIA_TO_CHIP[c] || CATEGORIA_TO_CHIP["default"]);
    // FIX CRÍTICO: El data-sector debe contener *todos* los chip keys separados por espacio para permitir el filtrado múltiple.
    const chipList = [...new Set(chipKeys)].join(' '); 
    
    const logoPath = empresa.logoEmpresa ? empresa.logoEmpresa : 'meta.jpeg';
    const searchTags = [empresa.nombreEmpresa, empresa.categoria, ...(empresa.productos || []), empresa.descripcion || ''].join(' ').toLowerCase();
    const paginaWeb = safeUrl(empresa.paginaWeb || '');

    return `
      <div class="empresa-card empresa-card--logo" data-id="${id}" data-sector="${chipList}" data-name="${escAttr(empresa.nombreEmpresa)}" data-tags="${escAttr(searchTags)}" aria-hidden="true">
        <div id="closed-card" class="closed-card" aria-hidden="false" style="display:flex">
          <img class="empresa-image empresa-image--logo" src="empresas/${escAttr(logoPath)}" alt="${escAttr(empresa.nombreEmpresa)}" onerror="this.src='meta.jpeg'">
          <div class="overlay">
            <h3 class="overlay-title">${escAttr(empresa.nombreEmpresa)}</h3>
            <p class="overlay-description">${escAttr(empresa.categoria)}</p>
          </div>
        </div>

        <div id="open-card" class="open-card" style="display:none" aria-hidden="true">
          <div class="header-card">
            <img class="empresa-image-small" src="empresas/${escAttr(logoPath)}" alt="${escAttr(empresa.nombreEmpresa)}" onerror="this.src='meta.jpeg'">
            <div class="header-actions" aria-hidden="false">
              ${paginaWeb ? `<a href="${escAttr(paginaWeb)}" class="card-link" target="_blank" rel="noopener">Visitar página web</a>` : ''}
              <button class="btn-cerrar" type="button" aria-label="Cerrar tarjeta">✕ Cerrar</button>
            </div>
          </div>

          <h3 class="overlay-title">${escAttr(empresa.nombreEmpresa)}</h3>
          <p class="overlay-description">${escAttr(empresa.descripcion || '')}</p>

          <div class="empresa-detalle">
            <p><strong>Responsable:</strong> ${escAttr(empresa.nombreResponsable || '-')}</p>
            <p><strong>Contacto:</strong> ${escAttr(empresa.contacto || '-')}</p>
            <p><strong>Email:</strong> ${empresa.correoElectronico ? `<a href="mailto:${escAttr(empresa.correoElectronico)}">${escAttr(empresa.correoElectronico)}</a>` : '-'}</p>
            <p><strong>Dirección:</strong> ${escAttr(empresa.direccion || '-')}</p>
            <p><strong>Actividad:</strong> ${escAttr(empresa.actividadPrincipal || '-')}</p>
            <p><strong>Productos:</strong> ${(empresa.productos || []).map(p => escAttr(p)).join(', ')}</p>
          </div>
        </div>
      </div>
    `;
  }

  function cargarEmpresas(){
    const grid = document.getElementById('empGrid');
    if(!grid) return;
    // CRÍTICO: El array 'Empresas' se asume global de Empresas.js
    if(typeof Empresas === 'undefined' || Empresas.length === 0){
      grid.innerHTML = '<p>No se pudieron cargar las empresas o la lista está vacía.</p>';
      console.error('Array Empresas no disponible o vacío.');
      return;
    }
    grid.innerHTML = Empresas.map((e,i) => generarTarjetaEmpresa(e,i)).join('');
    // add visible class in stagger
    requestAnimationFrame(()=> {
      grid.querySelectorAll('.empresa-card').forEach((card, idx) => setTimeout(()=> card.classList.add('visible'), idx*40));
    });
  }

  function applyFilter(){
    const grid = document.getElementById('empGrid') || document.querySelector('.empresas-grid');
    if(!grid) return;
    const cards = Array.from(grid.querySelectorAll('.empresa-card'));
    const activeChip = document.querySelector('.chips .filter-chip.is-active');
    const input = document.getElementById('empSearch');
    const sector = activeChip ? activeChip.dataset.sector : 'all';
    const q = (input?.value || '').trim().toLowerCase();
    
    cards.forEach(card => {
      // FIX CRÍTICO: Obtenemos la lista completa de sectores de la tarjeta
      const cSecList = card.dataset.sector; 
      const name = (card.dataset.name || '').toLowerCase();
      const tags = (card.dataset.tags || '').toLowerCase();
      
      // 1. Pasa el filtro de sector si: sector 'all' O el sector está incluido en la lista de sectores de la tarjeta.
      const sectorOk = (sector === 'all') || cSecList.includes(sector);
      
      // 2. Pasa el filtro de texto (la query está vacía O la query se encuentra en el nombre/tags)
      const textOk = !q || name.includes(q) || tags.includes(q);
      
      // Aplicar display: none solo si no pasa el filtro Y no está abierto como modal.
      if (!card.classList.contains('is-open')) {
        card.style.display = (sectorOk && textOk) ? '' : 'none';
        card.setAttribute('aria-hidden', (sectorOk && textOk) ? 'false' : 'true');
      } else {
        // La tarjeta abierta siempre debe ser visible (posición fixed)
        card.style.display = 'block';
        card.setAttribute('aria-hidden', 'false');
      }
    });
  }

  function configurarFiltros(){
    const chips = Array.from(document.querySelectorAll('.chips .filter-chip'));
    const input = document.getElementById('empSearch');
    
    // Asegura que el chip 'Todos los Rubros' esté activo al inicio si no hay otro
    if(!document.querySelector('.chips .filter-chip.is-active')){
         document.querySelector(`.chips .filter-chip[data-sector="all"]`)?.classList.add('is-active');
    }

    chips.forEach(ch => {
      ch.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('is-active'));
        ch.classList.add('is-active');
        applyFilter();
      });
    });
    
    // Asegurarse de que el contenedor de filtros exista
    const controlsContainer = document.querySelector('.emp-controls');
    if (!controlsContainer) return;

    // Añadir botón "Limpiar filtros" si no existe
    let clearBtn = controlsContainer.querySelector('.clear-filters');
    if(!clearBtn){
        clearBtn = document.createElement('button');
        clearBtn.id = 'clearFilters';
        clearBtn.className = 'clear-filters';
        clearBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        clearBtn.setAttribute('aria-label', 'Limpiar filtros y búsqueda');
        
        // El botón de limpiar debe ir dentro del contenedor controls-right (si existe), o al final de controls
        const controlsRight = controlsContainer.querySelector('.controls-right');
        if (controlsRight) {
             controlsRight.appendChild(clearBtn);
        } else {
             controlsContainer.appendChild(clearBtn);
        }
    }
    
    clearBtn?.addEventListener('click', () => {
        if(input) input.value = '';
        document.querySelectorAll('.chips .filter-chip').forEach(c => c.classList.remove('is-active'));
        document.querySelector(`.chips .filter-chip[data-sector="all"]`)?.classList.add('is-active');
        applyFilter();
    });

    input?.addEventListener('input', applyFilter);
  }

  // Expose function for other modules to set a sector filter and scroll
  window.setSectorAndScroll = function(sectorKey){
    const chips = Array.from(document.querySelectorAll('.chips .filter-chip'));
    chips.forEach(c => c.classList.remove('is-active'));
    const target = document.querySelector(`.chips .filter-chip[data-sector="${sectorKey}"]`);
    if(target) target.classList.add('is-active');
    applyFilter();
    const emp = document.getElementById('empresas');
    if(emp) emp.scrollIntoView({ behavior: 'smooth' });
  };

  // CRÍTICO: INICIALIZACIÓN DE EMPRESAS Y FILTROS
  cargarEmpresas();
  setTimeout(()=> { configurarFiltros(); applyFilter(); }, 90);


  /* ================ Apertura y cierre de tarjetas (Delegation - Floating Modal) ================ */
  (function(){
    const grid = document.getElementById('empGrid') || document.querySelector('.empresas-grid');
    if(!grid) return;
    let backdrop = document.getElementById('card-backdrop');
    
    // Crea el backdrop si no existe (defensivo)
    if(!backdrop){
      backdrop = document.createElement('div');
      backdrop.id = 'card-backdrop';
      backdrop.className = 'card-backdrop';
      document.body.appendChild(backdrop);
    }
    
    function openCard(card){
      if(!card) return;
      
      // 1. Cierra cualquier otra tarjeta abierta
      document.querySelectorAll('.empresa-card.is-open').forEach(c => closeCard(c));
      
      // 2. Crea un placeholder para evitar que la grid se colapse
      const placeholder = document.createElement('div');
      placeholder.id = `card-placeholder-${card.dataset.id}`;
      placeholder.className = 'card-placeholder';
      placeholder.style.height = `${card.offsetHeight}px`; // Altura original
      card.parentNode.replaceChild(placeholder, card);
      
      // 3. Mueve la tarjeta real al body para el posicionamiento fijo (floating)
      document.body.appendChild(card);
      
      // 4. Activa clases y estilos del modal
      card.classList.add('is-open');
      document.body.classList.add('modal-open'); 
      backdrop.classList.add('visible'); // AÑADE LA CLASE VISIBLE AL BACKDROP

      const closedPanel = card.querySelector('#closed-card');
      const openPanel = card.querySelector('#open-card');
      if(closedPanel) closedPanel.style.display = 'none';
      if(openPanel) openPanel.style.display = 'block';

      // 5. Se asegura de que la tarjeta flotante sea visible
      card.style.display = 'block'; 
      card.style.position = 'fixed';
      card.setAttribute('aria-hidden', 'false');
      
      // 6. Restablece el filtro para que las tarjetas de fondo (cerradas) se oculten correctamente
      applyFilter(); 
    }

    function closeCard(card){
      if(!card) return;
      
      // 1. Desactiva clases y estilos
      card.classList.remove('is-open');
      card.style.position = ''; // Los estilos CSS se encargan del positioning fixed, esto los limpia
      card.style.transform = '';
      card.style.top = '';
      card.style.left = '';

      const closedPanel = card.querySelector('#closed-card');
      const openPanel = card.querySelector('#open-card');
      if(closedPanel) closedPanel.style.display = 'flex';
      if(openPanel) openPanel.style.display = 'none';
      
      // 2. Vuelve a colocar la tarjeta en la grid
      const placeholderId = `card-placeholder-${card.dataset.id}`;
      const placeholder = document.getElementById(placeholderId);
      if (placeholder && placeholder.parentNode === grid) {
          grid.replaceChild(card, placeholder); // Vuelve a su lugar en el grid
      } else {
          grid.prepend(card); // Fallback: prepend al grid
      }
      
      // 3. Limpia el estado modal del body y backdrop
      document.body.classList.remove('modal-open');
      backdrop.classList.remove('visible'); // REMUEVE LA CLASE VISIBLE DEL BACKDROP
      
      // 4. Restablece el filtro (para que la tarjeta cerrada tenga el display correcto)
      applyFilter();
    }

    grid.addEventListener('click', function(e){
      const card = e.target.closest('.empresa-card');
      if(!card) return;
      
      // Ignora si hace click en un botón de link dentro de una tarjeta cerrada (hover overlay)
      if (e.target.tagName === 'A' || e.target.closest('a')) return;

      // Si hace click en una tarjeta cerrada, la abre
      if (!card.classList.contains('is-open')) {
        openCard(card);
        e.stopPropagation();
        return;
      }
    });

    // Delegación para el botón de cierre (funciona incluso si está en el body)
    document.body.addEventListener('click', function(e){
        const card = e.target.closest('.empresa-card.is-open');
        // Si hace click en el botón "✕ Cerrar"
        if (e.target.closest('.btn-cerrar') && card){
            closeCard(card);
            e.stopPropagation();
            return;
        }
        // Si hace click en un link dentro del modal (debe permitir la navegación)
        if(e.target.tagName === 'A' && card){
            e.stopPropagation();
        }
    });

    // Cierre al hacer click en el backdrop
    backdrop.addEventListener('click', function(){ 
        const oc = document.querySelector('.empresa-card.is-open'); 
        if(oc) closeCard(oc); 
    });
    
    // Cierre con tecla Escape
    document.addEventListener('keydown', function(e){ 
        if(e.key === 'Escape'){ 
            const oc = document.querySelector('.empresa-card.is-open'); 
            if(oc) closeCard(oc); 
        } 
    });
  })();


  /* ----------------- Ofertas accordion + "Ver empresas" injection ----------------- */
  (function(){
    const OFERTA_TO_SECTOR = {
      'Servicios de Ingeniería y Consultoría': 'ingenieria',
      'Equipos y Componentes Industriales': 'equipos',
      'Tecnologías y Automatización': 'tecnologia',
      'Seguridad y Medio Ambiente': 'seguridad',
      'Logística y Servicios de Apoyo': 'logistica'
    };

    document.querySelectorAll('.oferta-item').forEach(item => {
      const btn = item.querySelector('.oferta-btn');
      const contenido = item.querySelector('.oferta-contenido');
      if(btn){
        btn.setAttribute('role','button');
        btn.setAttribute('aria-expanded', item.classList.contains('active') ? 'true' : 'false');
        btn.addEventListener('click', function(e){
          e.preventDefault();
          const open = item.classList.toggle('active'); // Usar 'active' según estilos CSS de ofertas
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
      }
      // If mapping exists, inject "Ver empresas" button at end of content
      if(contenido){
        const label = btn ? btn.textContent.trim() : '';
        const sector = OFERTA_TO_SECTOR[label];
        if(sector){
          // Asegurarse de que el botón no exista antes de inyectar
          if(!contenido.querySelector('.oferta-ver')){
            const p = document.createElement('p'); // Usar un párrafo para contener el link
            const a = document.createElement('a');
            a.className = 'oferta-ver card-link';
            a.href = '#empresas';
            a.textContent = 'Ver empresas del rubro';
            a.dataset.sector = sector;
            a.addEventListener('click', function(ev){
              ev.preventDefault();
              window.setSectorAndScroll(sector); // Usa la función expuesta
            });
            p.appendChild(a);
            contenido.appendChild(p); // Añade el nuevo párrafo al final del contenido
          } else {
            // ensure data-sector is set if preexisting
            const existing = contenido.querySelector('.oferta-ver');
            if(existing) existing.dataset.sector = sector;
          }
        }
      }
    });
  })();


  /* ----------------- Oferta filter buttons (if any) ----------------- */
  (function(){
    document.querySelectorAll('.oferta-filtrar').forEach(btn => {
      btn.addEventListener('click', function(e){
        e.preventDefault();
        const sector = btn.dataset.sector;
        window.setSectorAndScroll(sector);
      });
    });
  })();


// ===== MINI MENU (cuando desaparece header) =====
const miniMenu = document.getElementById('mini-menu');
const header = document.querySelector('.site-header');
if (miniMenu && header) {
  const miniMenuObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) {
        miniMenu.classList.add('show');
      } else {
        miniMenu.classList.remove('show');
      }
    });
  });
  miniMenuObserver.observe(header);
}

// ===== THEME TOGGLE (oscuro / claro) =====
(function(){
  const headerToggle = document.getElementById('theme-toggle');
  const miniToggle = document.getElementById('mini-theme-toggle');
  const THEME_KEY = 'site-theme';

  function setTheme(isDark) {
    document.body.classList.toggle('dark', isDark);
    document.body.classList.toggle('dark-mode', isDark);
    document.body.classList.toggle('dark-theme', isDark);
    document.body.setAttribute('data-theme', isDark ? 'dark' : 'light');

    const icon = isDark 
      ? '<i class="fa-solid fa-sun"></i>' 
      : '<i class="fa-solid fa-moon"></i>';
    if (headerToggle) headerToggle.innerHTML = icon;
    if (miniToggle) miniToggle.innerHTML = icon;

    try { localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light'); } catch(e){}
  }

  const stored = (()=>{ try { return localStorage.getItem(THEME_KEY); } catch(e) { return null; } })();
  const prefers = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = stored === 'dark' || (!stored && prefers);

  setTheme(initial);

  function toggleAction(e){
    if (e) e.preventDefault();
    setTheme(!document.body.classList.contains('dark'));
  }

  if (headerToggle) headerToggle.addEventListener('click', toggleAction);
  // FIX: El toggle del mini-menu ahora se hace en el bloque superior
  // if (miniToggle) miniToggle.addEventListener('click', function(e){ e.stopPropagation(); toggleAction(e); });
  if (miniToggle) miniToggle.addEventListener('click', toggleAction);

  window.__setSiteTheme = setTheme;
  (function() {
      // 1. Crear el observador
      const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
              if (entry.isIntersecting) {
                  // 2. Añadir la clase .is-visible cuando el elemento entra en la pantalla
                  entry.target.classList.add('is-visible');
                  // 3. (Opcional) Dejar de observar el elemento una vez animado
                  observer.unobserve(entry.target);
              }
          });
      }, { 
          threshold: 0.1 // El elemento se activa al ser visible en un 10%
      });

      // 4. Observar todos los elementos con la clase .animate
      document.querySelectorAll('.animate').forEach(el => {
          observer.observe(el);
      });
  })();

})();


}); // DOMContentLoaded end