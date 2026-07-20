(function () {
  // Aplicar tema guardado ANTES de que el navegador cargue para evitar errores
  if (localStorage.getItem('itzy-theme') === 'dark') {
    document.body.classList.add('dark');
  }

  // Crear botón flotante
  const btn = document.createElement('button');
  btn.id = 'theme-toggle';
  btn.setAttribute('aria-label', 'Cambiar modo oscuro');
  btn.innerHTML = document.body.classList.contains('dark') ? '☀️' : '🌙';

  Object.assign(btn.style, {
    position:       'fixed',
    bottom:         '2rem',
    right:          '2rem',
    zIndex:         '9998',
    width:          '48px',
    height:         '48px',
    borderRadius:   '50%',
    border:         '1.5px solid rgba(148,199,190,.35)',
    background:     'var(--white, #fff)',
    boxShadow:      '0 4px 20px rgba(148,199,190,.25)',
    cursor:         'pointer',
    fontSize:       '1.2rem',
    display:        'flex',
    alignItems:     'center',
    justifyContent: 'center',
    transition:     'transform .2s, box-shadow .2s',
  });

  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'scale(1.12)';
    btn.style.boxShadow = '0 8px 28px rgba(148,199,190,.4)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform  = 'scale(1)';
    btn.style.boxShadow  = '0 4px 20px rgba(148,199,190,.25)';
  });

  btn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    btn.innerHTML = isDark ? '☀️' : '🌙';
    // Sincronizar color de fondo del botón
    btn.style.background = isDark ? '#1e2724' : '#ffffff';
    localStorage.setItem('itzy-theme', isDark ? 'dark' : 'light');
  });

  // Sincronizar color inicial si ya es dark
  if (document.body.classList.contains('dark')) {
    btn.style.background = '#1e2724';
  }

  document.body.appendChild(btn);
})();

// Para cambiar fecha editar acá, formato: año, mes, día, hora, minuto, segundos.
const COMEBACK_DATE = new Date('2026-05-18T00:00:00');

function updateClock() {
  const diff = COMEBACK_DATE - new Date();
  if (diff <= 0) {
    ['cd-days','cd-hours','cd-mins','cd-secs'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '00';
    });
    return;
  }
  const pad   = n => String(Math.floor(n)).padStart(2, '0');
  const set   = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  set('cd-days',  pad(diff / 86400000));
  set('cd-hours', pad((diff % 86400000) / 3600000));
  set('cd-mins',  pad((diff % 3600000)  / 60000));
  set('cd-secs',  pad((diff % 60000)    / 1000));
}

if (document.getElementById('cd-days')) {
  updateClock();
  setInterval(updateClock, 1000);
}

