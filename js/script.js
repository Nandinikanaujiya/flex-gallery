// ============================
//  World Wonders — Gallery JS
// ============================

document.addEventListener('DOMContentLoaded', () => {

  /* ── Filter Logic ── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.card');
  const countEl   = document.getElementById('visible-count');

  function updateCount() {
    const visible = [...cards].filter(c => !c.classList.contains('hidden')).length;
    countEl.textContent = visible;
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Toggle active state
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show/hide cards with a mini-animation
      cards.forEach(card => {
        const region = card.dataset.region;
        if (filter === 'all' || region === filter) {
          card.classList.remove('hidden');
          card.style.animation = 'none';
          void card.offsetWidth; // reflow
          card.style.animation = 'cardEnter 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards';
        } else {
          card.classList.add('hidden');
        }
      });

      updateCount();
    });
  });

  /* ── Lightbox Logic ── */
  const lightbox  = document.getElementById('lightbox');
  const lbImg     = document.getElementById('lb-img');
  const lbName    = document.getElementById('lb-name');
  const lbCountry = document.getElementById('lb-country');
  const lbDesc    = document.getElementById('lb-desc');
  const lbClose   = document.getElementById('lb-close');

  function openLightbox(card) {
    const img     = card.querySelector('.card-img-wrap img');
    const name    = card.dataset.name;
    const country = card.dataset.country;
    const desc    = card.dataset.desc;

    lbImg.src       = img.src;
    lbImg.alt       = name;
    lbName.textContent    = name;
    lbCountry.textContent = country;
    lbDesc.textContent    = desc;

    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  // Open on expand button click
  document.querySelectorAll('.expand-btn').forEach((btn, i) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openLightbox(cards[i]);
    });
  });

  // Close on button or backdrop
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });

  /* ── Intersection Observer: scroll fade-in ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.animationPlayState = 'running';
      }
    });
  }, { threshold: 0.1 });

  cards.forEach(card => {
    card.style.animationPlayState = 'paused';
    observer.observe(card);
  });

  /* ── Cursor glow effect on gallery ── */
  const gallery = document.getElementById('gallery');
  gallery.addEventListener('mousemove', (e) => {
    const rect = gallery.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    gallery.style.setProperty('--mx', `${x}px`);
    gallery.style.setProperty('--my', `${y}px`);
  });

  // Initial count
  updateCount();
});
