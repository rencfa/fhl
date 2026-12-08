/* ==========================================================================
   FHL Consultants - Interactions légères (Vanilla JS, zéro dépendance)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Menu mobile
  const navToggle = document.querySelector('[data-nav-toggle]');
  const mainNav = document.querySelector('[data-main-nav]');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      mainNav.classList.toggle('is-open');
    });
  }

  // 2. Façade vidéo (chargement des iframes uniquement au clic pour la performance)
  document.querySelectorAll('[data-video-embed]').forEach((facade) => {
    facade.addEventListener('click', () => {
      const embedUrl = facade.getAttribute('data-video-embed');
      const title = facade.getAttribute('data-video-title') || 'Lecteur vidéo';
      if (!embedUrl) return;

      const separator = embedUrl.includes('?') ? '&' : '?';
      const iframe = document.createElement('iframe');
      iframe.src = `${embedUrl}${separator}autoplay=1`;
      iframe.title = title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;

      facade.innerHTML = '';
      facade.appendChild(iframe);
    });
  });

  // 3. Filtrage de la revue de presse (par titre de média et recherche texte)
  const filterButtons = document.querySelectorAll('[data-press-filter]');
  const pressSearch = document.querySelector('[data-press-search]');
  const pressItems = document.querySelectorAll('[data-press-item]');
  const pressCounter = document.querySelector('[data-press-count]');

  if (pressItems.length > 0) {
    let activeMedia = 'all';
    let searchTerm = '';

    const updatePressList = () => {
      let visible = 0;
      pressItems.forEach((item) => {
        const media = (item.getAttribute('data-media') || '').toLowerCase();
        const text = item.textContent.toLowerCase();
        const matchesMedia = activeMedia === 'all' || media.includes(activeMedia);
        const matchesSearch = !searchTerm || text.includes(searchTerm);

        if (matchesMedia && matchesSearch) {
          item.classList.remove('is-hidden');
          visible++;
        } else {
          item.classList.add('is-hidden');
        }
      });

      if (pressCounter) {
        pressCounter.textContent = `${visible} publication${visible > 1 ? 's' : ''}`;
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        activeMedia = btn.getAttribute('data-press-filter') || 'all';
        updatePressList();
      });
    });

    if (pressSearch) {
      pressSearch.addEventListener('input', (e) => {
        searchTerm = e.target.value.trim().toLowerCase();
        updatePressList();
      });
    }
  }

  // 4. Filtrage du Blog (Articles vs PDF Psychologies Magazine)
  const blogButtons = document.querySelectorAll('[data-blog-filter]');
  const blogCards = document.querySelectorAll('[data-blog-card]');
  if (blogButtons.length > 0 && blogCards.length > 0) {
    blogButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        blogButtons.forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        const category = btn.getAttribute('data-blog-filter');
        blogCards.forEach((card) => {
          const cardCat = card.getAttribute('data-category');
          if (category === 'all' || cardCat === category) {
            card.style.display = '';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 5. Pré-sélection automatique du sujet sur la page Contact (?sujet=...)
  const subjectSelect = document.querySelector('#contact-sujet');
  if (subjectSelect) {
    const params = new URLSearchParams(window.location.search);
    const sujet = params.get('sujet');
    if (sujet) {
      subjectSelect.value = sujet;
    }
  }
});
