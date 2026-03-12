// ─────────────────────────────────────────
//  La Brasería — main.js
// ─────────────────────────────────────────

/* ── Menú hamburguesa (móvil) ── */
function toggleMenu() {
  const nav = document.querySelector('.navbar nav');
  nav.classList.toggle('open');
}

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.navbar nav a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.navbar nav').classList.remove('open');
  });
});

// Cerrar menú al hacer clic fuera
document.addEventListener('click', (e) => {
  const navbar = document.querySelector('.navbar');
  if (!navbar.contains(e.target)) {
    document.querySelector('.navbar nav').classList.remove('open');
  }
});


/* ── Navbar: fondo sólido al hacer scroll ── */
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});


/* ── Tabs del menú (menu.html) ── */
function showTab(tabId) {
  // Ocultar todos los contenidos
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });

  // Desactivar todos los botones
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });

  // Activar el tab seleccionado
  const selectedTab = document.getElementById(tabId);
  if (selectedTab) selectedTab.classList.add('active');

  // Activar el botón correspondiente
  document.querySelectorAll('.tab-btn').forEach(btn => {
    if (btn.getAttribute('onclick') === `showTab('${tabId}')`) {
      btn.classList.add('active');
    }
  });
}


/* ── Formulario de contacto ── */
function enviarFormulario(e) {
  e.preventDefault();

  const form = document.querySelector('.contacto-form');
  const success = document.getElementById('formSuccess');

  // Simular envío con pequeño delay
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = 'Enviando...';
  btn.disabled = true;

  setTimeout(() => {
    form.style.display = 'none';
    success.style.display = 'flex';
  }, 1000);
}


/* ── Animación de entrada con IntersectionObserver ── */
const observerOptions = {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Elementos que se animarán al entrar en pantalla
const animatedEls = document.querySelectorAll(
  '.feature-item, .plato-card, .valor-card, .equipo-card, .premio, .menu-item, .info-block'
);

animatedEls.forEach((el, i) => {
  el.style.transitionDelay = `${i * 60}ms`;
  el.classList.add('fade-up');
  observer.observe(el);
});


/* ── Scroll suave para los botones de ancla ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ── Flecha de scroll hero ── */
const heroScroll = document.querySelector('.hero-scroll');
if (heroScroll) {
  heroScroll.addEventListener('click', () => {
    const nextSection = document.querySelector('.features') || document.querySelector('section:nth-of-type(2)');
    if (nextSection) nextSection.scrollIntoView({ behavior: 'smooth' });
  });
}