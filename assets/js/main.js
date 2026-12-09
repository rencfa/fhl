document.addEventListener('DOMContentLoaded', () => {
  // 1. Menu mobile
  const toggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  if (toggle && navList) {
    toggle.addEventListener('click', () => {
      const isOpen = navList.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // 2. Chargement différé des vidéos YouTube (Performance & RGPD)
  document.querySelectorAll('.video-facade').forEach((el) => {
    el.addEventListener('click', () => {
      const videoId = el.getAttribute('data-video-id');
      if (!videoId || el.querySelector('iframe')) return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
      iframe.title = el.getAttribute('data-title') || 'Vidéo Florence Lautrédou';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      el.innerHTML = '';
      el.appendChild(iframe);
    });
  });

  // 3. Filtres par catégorie (Vidéos, Presse, Blog)
  const filterTabs = document.querySelectorAll('[data-filter-target]');
  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const group = tab.getAttribute('data-filter-group') || 'default';
      const target = tab.getAttribute('data-filter-target');

      document.querySelectorAll(`[data-filter-group="${group}"]`).forEach((t) => {
        t.classList.remove('is-active');
      });
      tab.classList.add('is-active');

      document.querySelectorAll(`[data-item-group="${group}"]`).forEach((item) => {
        const categories = (item.getAttribute('data-category') || '').split(' ');
        if (target === 'all' || categories.includes(target)) {
          item.style.display = '';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // 4. Recherche instantanée (Presse / Vidéos / Références)
  const searchInputs = document.querySelectorAll('[data-search-group]');
  searchInputs.forEach((input) => {
    input.addEventListener('input', () => {
      const group = input.getAttribute('data-search-group');
      const query = input.value.toLowerCase().trim();
      document.querySelectorAll(`[data-item-group="${group}"]`).forEach((item) => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
      });
    });
  });
});
