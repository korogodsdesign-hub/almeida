// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
document.documentElement.classList.add('js-reveal');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
    el.classList.add('visible');
  });
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -30px 0px'
  });

  document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => {
    observer.observe(el);
  });

  window.addEventListener('load', () => {
    setTimeout(() => {
      document.querySelectorAll('.reveal:not(.visible), .reveal-stagger:not(.visible)').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.2) {
          el.classList.add('visible');
        }
      });
    }, 200);
  });
}

// ============================================
// COUNTER ANIMATION FOR STATS
// ============================================
function animateCounter(valEl, target, duration) {
  const startTime = performance.now();
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  function update(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    valEl.textContent = Math.round(easeOut(progress) * target);
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const numEl = entry.target.querySelector('.num');
    if (!numEl || numEl.dataset.animated) return;
    numEl.dataset.animated = '1';

    const em = numEl.querySelector('em');
    const suffix = em ? em.textContent : '';
    const target = parseInt(numEl.textContent.replace(suffix, '').trim(), 10);

    if (!isNaN(target)) {
      // Replace content with span for animated value + em for suffix
      numEl.innerHTML = `<span class="counter-val">0</span><em>${suffix}</em>`;
      animateCounter(numEl.querySelector('.counter-val'), target, 1200);
    }
    counterObserver.unobserve(entry.target);
  });
}, { threshold: 0.4 });

document.querySelectorAll('.stat-item').forEach(el => counterObserver.observe(el));

// ============================================
// FAQ ACCORDION
// ============================================
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ============================================
// MOBILE MENU
// ============================================
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const menuClose = document.querySelector('.mobile-menu-close');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
}

if (menuClose && mobileMenu) {
  menuClose.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
}

// ============================================
// SMOOTH HEADER SHADOW ON SCROLL
// ============================================
const header = document.querySelector('.header');
if (header) {
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 20
      ? '0 4px 20px rgba(0,0,0,0.04)'
      : 'none';
  });
}

// ============================================
// FORM HANDLING
// ============================================
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = 'Sending...';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = '✓ Thank you!';
      contactForm.reset();
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
      }, 3000);
    }, 1200);
  });
}


// ============================================
// TESTIMONIALS FAN CAROUSEL
// ============================================
(function() {
  const stage = document.querySelector('.tc-fan-stage');
  if (!stage) return;

  const cards = Array.from(stage.querySelectorAll('.tc-fan-card'));
  const quotes = Array.from(document.querySelectorAll('.tc-fan-quote'));
  const prevBtn = document.querySelector('.tc-fan-prev');
  const nextBtn = document.querySelector('.tc-fan-next');
  const total = cards.length;
  let active = Math.floor(total / 2);

  function getStyle(pos) {
    const abs = Math.abs(pos);
    const spread = 180;
    const x = pos * spread;
    const y = abs * 14;
    const rot = pos * 12;
    const scale = abs === 0 ? 1 : abs === 1 ? 0.78 : 0.62;
    const opacity = abs === 0 ? 1 : abs === 1 ? 0.7 : 0.45;
    const blur = abs === 0 ? 0 : abs === 1 ? 1 : 2;
    const zIndex = 10 - abs * 3;
    return { x, y, rot, scale, opacity, blur, zIndex };
  }

  function render() {
    cards.forEach((card, i) => {
      let pos = i - active;
      if (pos > Math.floor(total / 2)) pos -= total;
      if (pos < -Math.floor(total / 2)) pos += total;
      const visible = Math.abs(pos) <= 2;
      const s = getStyle(pos);
      card.style.transform = 'translateX(' + s.x + 'px) translateY(' + s.y + 'px) rotate(' + s.rot + 'deg) scale(' + s.scale + ')';
      card.style.opacity = visible ? s.opacity : 0;
      card.style.filter = s.blur > 0 ? 'blur(' + s.blur + 'px) brightness(0.82)' : 'none';
      card.style.zIndex = s.zIndex;
      card.style.pointerEvents = visible ? 'auto' : 'none';
    });
    quotes.forEach((q, i) => {
      q.classList.toggle('active', i === active);
    });
  }

  cards.forEach((card, i) => {
    card.addEventListener('click', () => goTo(i));
  });

  function goTo(idx) {
    active = ((idx % total) + total) % total;
    render();
  }

  prevBtn && prevBtn.addEventListener('click', () => goTo(active - 1));
  nextBtn && nextBtn.addEventListener('click', () => goTo(active + 1));

  document.addEventListener('keydown', function(e) {
    if (!document.querySelector('.tc-fan-stage')) return;
    if (e.key === 'ArrowLeft') goTo(active - 1);
    if (e.key === 'ArrowRight') goTo(active + 1);
  });

  var touchStartX = 0;
  stage.addEventListener('touchstart', function(e) { touchStartX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function(e) {
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (dx < -50) goTo(active + 1);
    else if (dx > 50) goTo(active - 1);
  });

  render();
})();

// ============================================
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  const moveTitle = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 8;
    const y = (e.clientY / window.innerHeight - 0.5) * 8;
    heroTitle.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  document.addEventListener('mousemove', moveTitle);
}

// ============================================
// GALLERY SLIDER — mobile dot indicators
// ============================================
(function () {
  const slider = document.querySelector('.gallery-slider');
  if (!slider) return;

  const track = slider.querySelector('.gallery-slider-track');
  const dotsContainer = slider.querySelector('.gallery-slider-dots');
  const slides = slider.querySelectorAll('.gallery-slide');
  if (!slides.length || !dotsContainer) return;

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Slide ' + (i + 1));
    dot.addEventListener('click', () => {
      slides[i].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.gallery-dot');

  // Update active dot on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        const idx = Array.from(slides).indexOf(entry.target);
        dots.forEach((d, i) => d.classList.toggle('active', i === idx));
      }
    });
  }, { root: track, threshold: 0.5 });

  slides.forEach(slide => observer.observe(slide));
})();
