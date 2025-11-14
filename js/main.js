// main.js - carrega fragments de navbar e footer, inicializa interações comuns

async function loadFragment(selector, url) {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Falha ao carregar ' + url);
    const html = await res.text();
    document.querySelector(selector).innerHTML = html;
  } catch (err) {
    console.error(err);
  }
}

function setupMobileMenu() {
  const mobileMenuButton = document.getElementById('mobile-menu-button');
  if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', (e) => {
      const menu = document.getElementById('mobile-menu');
      const icon = document.getElementById('mobile-menu-icon');
      if (menu) menu.classList.toggle('is-open');
      if (icon) { icon.classList.toggle('fa-bars'); icon.classList.toggle('fa-times'); }
    });
  }
}

function highlightActiveLink() {
  const currentPage = window.location.pathname.split('/').pop();
  const navLinks = document.querySelectorAll('.nav-link-page');
  navLinks.forEach(link => {
    const linkPage = link.getAttribute('href').split('/').pop();
    if (linkPage === currentPage) {
      link.classList.add('active');
    }
  });
}

function setupBackToTop() {
  const back = document.getElementById('back-to-top-button');
  window.addEventListener('scroll', () => {
    if (!back) return;
    if (window.scrollY > 300) back.style.display = 'flex'; else back.style.display = 'none';
  });
  if (back) back.addEventListener('click', (e) => { e.preventDefault(); window.scrollTo({ top:0, behavior:'smooth' }); });
}

function setupCurrentYear() {
  const el = document.getElementById('current-year');
  if (el) el.textContent = new Date().getFullYear();
}

function initAOS() {
  if (window.AOS) AOS.init({ duration:600, once:true });
}

function initCounters() {
  const counters = document.querySelectorAll('.counter-value');
  if (counters.length === 0) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute('data-target');
        if (!target) return;
        const duration = 2000; const stepTime = 50; const steps = duration / stepTime; const increment = Math.ceil(target / steps);
        let current = 0;
        const update = () => {
          current += increment;
          if (current >= target) { counter.innerText = target.toLocaleString('pt-BR'); }
          else { counter.innerText = current.toLocaleString('pt-BR'); setTimeout(update, stepTime); }
        };
        update();
        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function initClientSwiper() {
    if (document.querySelector('.client-swiper')) {
        new Swiper('.client-swiper', {
            slidesPerView: 1,
            loop: true,
            autoplay: {
                delay: 2500,
                disableOnInteraction: false,
            },
            breakpoints: {
                480: {
                    slidesPerView: 2,
                },
                640: {
                    slidesPerView: 3,
                },
                768: {
                    slidesPerView: 4,
                },
                1024: {
                    slidesPerView: 5,
                },
            },
        });
    }
}

// fallback: se fetch para fragments falhar (p.ex. abrindo localmente sem servidor), tenta carregar via AJAX local usando fetch file:// pode falhar por CORS

document.addEventListener('DOMContentLoaded', async () => {
  // carregar fragments
  const navPlaceholder = document.getElementById('nav-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder) await loadFragment('#nav-placeholder', 'fragments/navbar.html');

  highlightActiveLink();
  setupMobileMenu();
  setupBackToTop();
  setupCurrentYear();
  initAOS(); // Re-enabled for testing
  // initCounters(); // Temporarily commented out for debugging
  initClientSwiper(); // Re-enabled for testing

  // Ajustes adicionais: transformar links 
  document.querySelectorAll('a[href^="/index.html"]').forEach(a => a.setAttribute('href', 'index.html'));
});
