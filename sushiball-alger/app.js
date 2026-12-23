/* ============================================================================
   SUSHIBALL ALGER — INTERACTIONS & ANIMATION DE L'OCÉAN
   ============================================================================ */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const formatDa = (amount) => `${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0')} Da`;

  const state = {
    activeCategory: 'signatures',
    activeFilter: 'all',
    searchQuery: '',
    selectedVariants: {}, // { [itemId]: variantIndex }
    cart: loadCart(),
    orderMode: 'livraison', // 'livraison' | 'emporter'
    orderConfirmed: null
  };

  function loadCart() {
    try {
      const saved = localStorage.getItem('sushiball_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('sushiball_cart_v1', JSON.stringify(state.cart));
    } catch {
      // Ignore storage errors silently
    }
  }

  /* --------------------------------------------------------------------------
     1. ANIMATION DE L'OCÉAN (CANVAS FLUIDE, LÉGER & RÉALISTE)
     -------------------------------------------------------------------------- */
  function initOceanCanvas() {
    const canvas = document.getElementById('oceanCanvas');
    const hero = document.getElementById('accueil');
    if (!canvas || !hero) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animId = null;
    let isVisible = true;
    let mouseX = 0.5;
    let mouseY = 0.5;
    let targetMouseX = 0.5;
    let targetMouseY = 0.5;
    let scrollFactor = 0;

    // Particules marines ultra-discrètes (poussière d'écume / lumière sous-marine)
    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + (i % 4) * 0.55,
      speedY: 0.008 + Math.random() * 0.014,
      drift: (Math.random() - 0.5) * 0.012,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.08 + Math.random() * 0.22
    }));

    // Rayons de lumière doux
    const rays = [
      { base: 0.22, width: 0.14, speed: 0.14, phase: 0.4, alpha: 0.045 },
      { base: 0.5, width: 0.18, speed: 0.1, phase: 2.1, alpha: 0.06 },
      { base: 0.78, width: 0.13, speed: 0.16, phase: 4.0, alpha: 0.04 }
    ];

    // Couches de vagues superposées pour un effet de profondeur réaliste
    const waves = [
      { yBase: 0.44, amp: 24, freq: 1.35, speed: 0.28, phase: 0.0, fillTop: 'rgba(130, 175, 194, 0.12)', fillBottom: 'rgba(16, 40, 54, 0.26)', crest: 'rgba(244, 196, 188, 0.18)', parallax: 14 },
      { yBase: 0.54, amp: 28, freq: 1.75, speed: -0.22, phase: 1.8, fillTop: 'rgba(124, 165, 184, 0.16)', fillBottom: 'rgba(18, 46, 61, 0.34)', crest: 'rgba(232, 241, 245, 0.22)', parallax: 20 },
      { yBase: 0.65, amp: 32, freq: 2.1, speed: 0.34, phase: 3.1, fillTop: 'rgba(226, 133, 118, 0.14)', fillBottom: 'rgba(20, 50, 66, 0.44)', crest: 'rgba(255, 224, 218, 0.26)', parallax: 28 },
      { yBase: 0.76, amp: 26, freq: 2.45, speed: -0.38, phase: 4.6, fillTop: 'rgba(143, 189, 207, 0.18)', fillBottom: 'rgba(14, 34, 46, 0.58)', crest: 'rgba(255, 255, 255, 0.28)', parallax: 36 },
      { yBase: 0.87, amp: 20, freq: 1.9, speed: 0.44, phase: 0.9, fillTop: 'rgba(184, 218, 232, 0.16)', fillBottom: 'rgba(12, 29, 39, 0.68)', crest: 'rgba(255, 255, 255, 0.24)', parallax: 44 }
    ];

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReducedMotion) drawFrame(0);
    }

    function drawFrame(timeSec) {
      ctx.clearRect(0, 0, width, height);

      // Lissage léger de la parallaxe souris
      mouseX += (targetMouseX - mouseX) * 0.04;
      mouseY += (targetMouseY - mouseY) * 0.04;
      const mx = mouseX - 0.5;
      const my = mouseY - 0.5;

      // Halo horizon rose saumon très subtil inspiré d'un lever de soleil sur la mer
      const horizonGrad = ctx.createRadialGradient(
        width * (0.5 + mx * 0.08),
        height * (0.3 + my * 0.06),
        width * 0.04,
        width * 0.5,
        height * 0.4,
        width * 0.58
      );
      horizonGrad.addColorStop(0, 'rgba(232, 160, 146, 0.22)');
      horizonGrad.addColorStop(0.45, 'rgba(124, 165, 184, 0.08)');
      horizonGrad.addColorStop(1, 'rgba(14, 31, 42, 0)');
      ctx.fillStyle = horizonGrad;
      ctx.fillRect(0, 0, width, height);

      // Rayons lumineux aquatiques
      for (const ray of rays) {
        const sway = Math.sin(timeSec * ray.speed + ray.phase) * 0.06;
        const centerX = width * (ray.base + sway + mx * 0.04);
        const halfW = width * ray.width;
        const grad = ctx.createLinearGradient(centerX, 0, centerX + halfW * 0.4, height * 0.92);
        grad.addColorStop(0, `rgba(255, 244, 240, ${ray.alpha})`);
        grad.addColorStop(0.55, `rgba(213, 229, 236, ${ray.alpha * 0.4})`);
        grad.addColorStop(1, 'rgba(213, 229, 236, 0)');

        ctx.beginPath();
        ctx.moveTo(centerX - halfW * 0.25, 0);
        ctx.lineTo(centerX + halfW * 0.25, 0);
        ctx.lineTo(centerX + halfW, height);
        ctx.lineTo(centerX - halfW * 0.55, height);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Vagues multicouches avec reflets fins
      const step = Math.max(18, Math.floor(width / 48));
      for (const w of waves) {
        const baseY = height * w.yBase + my * w.parallax + scrollFactor * w.parallax * 0.7;
        const t = timeSec * w.speed + w.phase;

        ctx.beginPath();
        ctx.moveTo(0, height);

        const crestPoints = [];
        for (let x = 0; x <= width + step; x += step) {
          const nx = x / width;
          const wave1 = Math.sin(nx * Math.PI * 2 * w.freq + t) * w.amp;
          const wave2 = Math.cos(nx * Math.PI * 2 * (w.freq * 0.58) - t * 0.72 + mx * 1.4) * (w.amp * 0.48);
          const wave3 = Math.sin(nx * Math.PI * 2 * (w.freq * 1.85) + t * 1.35) * (w.amp * 0.14);
          const y = baseY + wave1 + wave2 + wave3;
          ctx.lineTo(x, y);
          crestPoints.push([x, y]);
        }

        ctx.lineTo(width, height);
        ctx.closePath();

        const waveGrad = ctx.createLinearGradient(0, baseY - w.amp, 0, height);
        waveGrad.addColorStop(0, w.fillTop);
        waveGrad.addColorStop(1, w.fillBottom);
        ctx.fillStyle = waveGrad;
        ctx.fill();

        // Reflet lumineux fin sur la crête
        ctx.beginPath();
        crestPoints.forEach(([x, y], idx) => {
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = w.crest;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }

      // Micro-particules marines discrètes
      for (const p of particles) {
        const py = ((p.y - timeSec * p.speedY) % 1 + 1) % 1;
        const px = ((p.x + Math.sin(timeSec * 0.55 + p.phase) * 0.015 + timeSec * p.drift * 0.2) % 1 + 1) % 1;
        const fade = Math.sin(py * Math.PI);
        ctx.beginPath();
        ctx.arc(px * width, py * height, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 249, 252, ${p.alpha * fade})`;
        ctx.fill();
      }
    }

    function tick(now) {
      if (!isVisible) {
        animId = null;
        return;
      }
      drawFrame(now * 0.001);
      animId = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (!prefersReducedMotion) {
      window.addEventListener('mousemove', (e) => {
        targetMouseX = e.clientX / Math.max(1, window.innerWidth);
        targetMouseY = e.clientY / Math.max(1, window.innerHeight);
      }, { passive: true });

      window.addEventListener('scroll', () => {
        const max = Math.max(1, hero.offsetHeight);
        scrollFactor = Math.min(1, window.scrollY / max);
      }, { passive: true });

      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible && !animId) {
            animId = requestAnimationFrame(tick);
          }
        }, { threshold: 0 });
        io.observe(hero);
      }

      animId = requestAnimationFrame(tick);
    } else {
      drawFrame(0);
    }
  }

  /* --------------------------------------------------------------------------
     2. NAVBAR SCROLL & MENU MOBILE
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburgerBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const navLinks = Array.from(document.querySelectorAll('#desktopNav a'));

    const updateNav = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 48);
    };
    updateNav();
    window.addEventListener('scroll', updateNav, { passive: true });

    // Toggle Mobile Menu
    const toggleMobile = (open) => {
      const willOpen = typeof open === 'boolean' ? open : !mobileMenu.classList.contains('is-open');
      mobileMenu.classList.toggle('is-open', willOpen);
      hamburger.classList.toggle('is-open', willOpen);
      hamburger.setAttribute('aria-expanded', String(willOpen));
      mobileMenu.setAttribute('aria-hidden', String(!willOpen));
      document.body.classList.toggle('no-scroll', willOpen);
    };

    hamburger.addEventListener('click', () => toggleMobile());
    mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
      link.addEventListener('click', () => toggleMobile(false));
    });
    document.getElementById('mobileOrderBtn').addEventListener('click', () => {
      toggleMobile(false);
      openCart();
    });

    // Scroll spy déterministe : un seul lien actif à la fois
    const sections = ['accueil', 'menu', 'histoire', 'restaurants', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const updateActiveNav = () => {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let currentId = 'accueil';
      for (const section of sections) {
        if (section.offsetTop <= marker) {
          currentId = section.id;
        }
      }
      navLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
      });
    };
    updateActiveNav();
    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // Liens footer vers une catégorie précise du menu
    document.querySelectorAll('[data-jump-category]').forEach((link) => {
      link.addEventListener('click', () => {
        const cat = link.getAttribute('data-jump-category');
        if (cat) {
          state.activeCategory = cat;
          state.activeFilter = 'all';
          state.searchQuery = '';
          const searchEl = document.getElementById('menuSearchInput');
          if (searchEl) searchEl.value = '';
          renderMenuTabs();
          renderFilterChips();
          renderMenu();
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     3. RENDU DES INCONTOURNABLES
     -------------------------------------------------------------------------- */
  const IMAGE_POSITIONS = {
    'assets/images/grab-and-go-alger.jpeg': '50% 78%',
    'assets/images/sushiball-mochi.jpeg': '50% 78%'
  };

  function renderHighlights() {
    const grid = document.getElementById('highlightsGrid');
    if (!grid) return;

    grid.innerHTML = SIGNATURE_HIGHLIGHTS.map((item) => {
      const pos = IMAGE_POSITIONS[item.image] ? ` style="object-position:${IMAGE_POSITIONS[item.image]};"` : '';
      return `
      <article class="highlight-card reveal">
        <div class="highlight-card__media">
          <img src="${item.image}" alt="${item.title} — SushiBall Alger" loading="lazy"${pos} />
          <span class="highlight-card__tag">${item.tag}</span>
        </div>
        <div class="highlight-card__body">
          <span class="highlight-card__cat">${item.categoryLabel}</span>
          <h3 class="highlight-card__title">${item.title}</h3>
          <p class="highlight-card__desc">${item.description}</p>
          <div class="highlight-card__footer">
            <span class="highlight-card__price">${formatDa(item.price)}</span>
            <button type="button" class="btn-quick-add" data-quick-add="${item.menuItemId}">
              + Ajouter
            </button>
          </div>
        </div>
      </article>
    `;
    }).join('');
  }

  /* --------------------------------------------------------------------------
     4. MENU INTERACTIF (ONGLETS, RECHERCHE, FILTRES, VARIANTES)
     -------------------------------------------------------------------------- */
  const TAG_LABELS = {
    signature: 'Signature',
    vege: 'Végé',
    epice: 'Épicé',
    cuit: 'Cuit',
    crispy: 'Crispy'
  };

  function renderMenuTabs() {
    const container = document.getElementById('menuTabs');
    if (!container) return;

    const searching = state.searchQuery.length > 0;
    container.innerHTML = MENU_CATEGORIES.map((cat) => {
      const isActive = !searching && state.activeCategory === cat.id;
      return `
      <button
        type="button"
        role="tab"
        aria-selected="${isActive}"
        class="menu-tab ${isActive ? 'active' : ''}"
        data-category="${cat.id}"
      >
        ${cat.label}
      </button>
    `;
    }).join('');

    container.querySelectorAll('.menu-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.dataset.category;
        if (state.searchQuery.length > 0) {
          state.searchQuery = '';
          const input = document.getElementById('menuSearchInput');
          if (input) input.value = '';
        }
        renderMenuTabs();
        renderMenu();
      });
    });
  }

  function renderFilterChips() {
    document.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.filter === state.activeFilter);
    });
  }

  function initMenuControls() {
    renderMenuTabs();
    renderMenu();

    const searchInput = document.getElementById('menuSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value.trim().toLowerCase();
        renderMenuTabs();
        renderMenu();
      });
    }

    document.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.activeFilter = chip.dataset.filter;
        renderFilterChips();
        renderMenu();
      });
    });
  }

  function renderMenu() {
    const container = document.getElementById('menuGroups');
    if (!container) return;

    const searching = state.searchQuery.length > 0;
    const filtered = MENU_DATA.filter((item) => {
      const matchesCat = searching || item.category === state.activeCategory;
      const matchesTag = state.activeFilter === 'all' || item.tags.includes(state.activeFilter);
      const matchesQuery = !searching ||
        item.name.toLowerCase().includes(state.searchQuery) ||
        item.description.toLowerCase().includes(state.searchQuery) ||
        item.subgroup.toLowerCase().includes(state.searchQuery);
      return matchesCat && matchesTag && matchesQuery;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="menu-empty">
          <p>Aucun plat ne correspond à votre recherche. Essayez un autre mot-clé ou réinitialisez les filtres.</p>
          <button type="button" class="btn btn--outline-dark btn--small" id="resetMenuBtn" style="margin-top:1rem;">Réinitialiser</button>
        </div>
      `;
      document.getElementById('resetMenuBtn')?.addEventListener('click', () => {
        state.searchQuery = '';
        state.activeFilter = 'all';
        const input = document.getElementById('menuSearchInput');
        if (input) input.value = '';
        renderFilterChips();
        renderMenu();
      });
      return;
    }

    // Regroupement par sous-groupe
    const groups = new Map();
    filtered.forEach((item) => {
      if (!groups.has(item.subgroup)) groups.set(item.subgroup, []);
      groups.get(item.subgroup).push(item);
    });

    let html = '';
    groups.forEach((items, groupName) => {
      html += `
        <div class="menu-group">
          <h3 class="menu-group__title">
            ${groupName}
            <span>${items.length} ${items.length > 1 ? 'choix' : 'choix'}</span>
          </h3>
          <div class="menu-grid">
            ${items.map((item) => {
              const vIdx = state.selectedVariants[item.id] ?? (item.variants.length > 1 ? 1 : 0);
              const safeIdx = Math.min(vIdx, item.variants.length - 1);
              const activeVariant = item.variants[safeIdx];
              return `
                <article class="menu-item">
                  <div class="menu-item__top">
                    <h4 class="menu-item__name">${item.name}</h4>
                    <span class="menu-item__leader" aria-hidden="true"></span>
                    <span class="menu-item__price">${formatDa(activeVariant.price)}</span>
                  </div>
                  <p class="menu-item__desc">${item.description}</p>
                  ${item.tags.length ? `
                    <div class="menu-item__tags">
                      ${item.tags.map((t) => `<span class="tag tag--${t}">${TAG_LABELS[t] || t}</span>`).join('')}
                    </div>
                  ` : ''}
                  <div class="menu-item__actions">
                    <div class="variant-pills">
                      ${item.variants.map((v, i) => `
                        <button
                          type="button"
                          class="variant-pill ${i === safeIdx ? 'active' : ''}"
                          data-variant-item="${item.id}"
                          data-variant-idx="${i}"
                        >
                          ${v.label} · ${formatDa(v.price)}
                        </button>
                      `).join('')}
                    </div>
                    <button
                      type="button"
                      class="btn-add-item"
                      data-add-item="${item.id}"
                      data-add-variant="${safeIdx}"
                    >
                      + Ajouter
                    </button>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        </div>
      `;
    });

    container.innerHTML = html;

    // Sélection de variante (ex. 04 pcs / 08 pcs, Classique / Crispy)
    container.querySelectorAll('[data-variant-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.variantItem;
        const idx = Number(btn.dataset.variantIdx);
        state.selectedVariants[id] = idx;
        renderMenu();
      });
    });

    // Ajout au panier
    container.querySelectorAll('[data-add-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(btn.dataset.addItem, Number(btn.dataset.addVariant));
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. GALERIE & RESTAURANTS
     -------------------------------------------------------------------------- */
  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    grid.innerHTML = GALLERY_ITEMS.map((item, idx) => `
      <figure class="gallery-item" data-gallery-idx="${idx}" tabindex="0" role="button" aria-label="Agrandir : ${item.caption}">
        <img src="${item.src}" alt="${item.caption} — ${item.sub}" loading="lazy" />
        <figcaption class="gallery-item__overlay">
          <span class="gallery-item__title">${item.caption}</span>
          <span class="gallery-item__sub">${item.sub}</span>
        </figcaption>
      </figure>
    `).join('');

    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightboxImg');
    const lbCap = document.getElementById('lightboxCaption');
    const lbClose = document.getElementById('lightboxClose');

    const openLightbox = (idx) => {
      const g = GALLERY_ITEMS[idx];
      if (!g) return;
      lbImg.src = g.src;
      lbImg.alt = g.caption;
      lbCap.innerHTML = `<strong>${g.caption}</strong><span>${g.sub}</span>`;
      lightbox.classList.add('is-open');
      document.body.classList.add('no-scroll');
    };

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      document.body.classList.remove('no-scroll');
    };

    grid.querySelectorAll('[data-gallery-idx]').forEach((el) => {
      el.addEventListener('click', () => openLightbox(Number(el.dataset.galleryIdx)));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(Number(el.dataset.galleryIdx));
        }
      });
    });

    lbClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeCart();
      }
    });
  }

  function renderRestaurants() {
    const grid = document.getElementById('locationsGrid');
    if (!grid) return;

    grid.innerHTML = SUSHIBALL_CONFIG.restaurants.map((r) => `
      <article class="location-card reveal">
        <div class="location-card__media">
          <img src="${r.image}" alt="${r.name}" loading="lazy" />
          <span class="location-card__badge">${r.badge}</span>
        </div>
        <div class="location-card__body">
          <h3 class="location-card__title">${r.name}</h3>
          <div class="location-card__info">
            <span>${r.address}</span>
            <span>${r.hours}</span>
            <span>${r.phone}</span>
          </div>
          <div class="location-card__features">
            ${r.features.map((f) => `<span>${f}</span>`).join('')}
          </div>
          <div style="margin-top:auto; padding-top:1rem;">
            <a href="#contact" class="btn btn--outline-dark btn--small">Réserver / Contacter</a>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* --------------------------------------------------------------------------
     6. PANIER & DRAWER DE COMMANDE
     -------------------------------------------------------------------------- */
  function addToCart(itemId, variantIdx = 0) {
    const item = MENU_DATA.find((m) => m.id === itemId);
    if (!item) return;

    const safeIdx = Math.min(Math.max(0, variantIdx), item.variants.length - 1);
    const variant = item.variants[safeIdx];
    const key = `${item.id}::${variant.label}`;

    const existing = state.cart.find((c) => c.key === key);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key,
        id: item.id,
        name: item.name,
        variant: variant.label,
        price: variant.price,
        qty: 1
      });
    }

    state.orderConfirmed = null;
    saveCart();
    updateCartBadge(true);
    renderCart();
    showToast(`${item.name} (${variant.label}) ajouté`);
  }

  function updateQty(key, delta) {
    const idx = state.cart.findIndex((c) => c.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      state.cart.splice(idx, 1);
    }
    saveCart();
    updateCartBadge(false);
    renderCart();
  }

  function updateCartBadge(bump) {
    const badge = document.getElementById('cartCount');
    if (!badge) return;
    const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
    badge.textContent = String(totalQty);
    if (bump) {
      badge.classList.remove('bump');
      void badge.offsetWidth;
      badge.classList.add('bump');
    }
  }

  function openCart() {
    document.getElementById('cartBackdrop').classList.add('is-open');
    document.getElementById('cartDrawer').classList.add('is-open');
    document.body.classList.add('no-scroll');
    renderCart();
  }

  function closeCart() {
    document.getElementById('cartBackdrop').classList.remove('is-open');
    document.getElementById('cartDrawer').classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }

  function renderCart() {
    const body = document.getElementById('cartBody');
    const footer = document.getElementById('cartFooter');
    if (!body || !footer) return;

    if (state.orderConfirmed) {
      body.innerHTML = `
        <div class="cart-confirmation">
          <strong style="display:block; font-family:var(--font-serif); font-size:1.5rem; margin-bottom:0.45rem;">Commande préparée</strong>
          <p>${state.orderConfirmed.summary}</p>
          <p style="margin-top:0.75rem; font-size:0.82rem; opacity:0.85;">
            Référence : <strong>#${state.orderConfirmed.ref}</strong> — Vous pouvez transmettre ce récapitulatif directement par WhatsApp à notre équipe à Alger.
          </p>
        </div>
        <button type="button" class="btn btn--primary" id="whatsappSendBtn" style="width:100%;">
          Envoyer via WhatsApp
        </button>
        <button type="button" class="btn btn--outline-dark" id="newOrderBtn" style="width:100%;">
          Nouvelle commande
        </button>
      `;
      footer.innerHTML = '';

      document.getElementById('whatsappSendBtn')?.addEventListener('click', () => {
        const msg = encodeURIComponent(state.orderConfirmed.whatsappText);
        window.open(`https://wa.me/${SUSHIBALL_CONFIG.whatsappNumber}?text=${msg}`, '_blank', 'noopener');
      });

      document.getElementById('newOrderBtn')?.addEventListener('click', () => {
        state.orderConfirmed = null;
        renderCart();
      });
      return;
    }

    if (state.cart.length === 0) {
      body.innerHTML = `
        <div class="cart-empty">
          <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.45">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <line x1="3" x2="21" y1="6" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <p>Votre panier est actuellement vide.<br/>Découvrez nos signatures et composez votre commande.</p>
          <a href="#menu" class="btn btn--outline-dark btn--small" id="exploreFromCartBtn">Parcourir le menu</a>
        </div>
      `;
      footer.innerHTML = '';
      document.getElementById('exploreFromCartBtn')?.addEventListener('click', closeCart);
      return;
    }

    const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const delivery = state.orderMode === 'livraison' && subtotal < SUSHIBALL_CONFIG.freeDeliveryFrom
      ? SUSHIBALL_CONFIG.deliveryFee
      : 0;
    const total = subtotal + delivery;

    body.innerHTML = `
      <div class="order-mode-toggle" role="group" aria-label="Mode de retrait">
        <button type="button" class="order-mode-btn ${state.orderMode === 'livraison' ? 'active' : ''}" data-mode="livraison">Livraison Alger</button>
        <button type="button" class="order-mode-btn ${state.orderMode === 'emporter' ? 'active' : ''}" data-mode="emporter">À emporter</button>
      </div>

      ${state.cart.map((item) => `
        <div class="cart-item">
          <div>
            <div class="cart-item__name">${item.name}</div>
            <div class="cart-item__variant">${item.variant}</div>
            <div class="cart-item__price">${formatDa(item.price * item.qty)}</div>
          </div>
          <div class="qty-control" aria-label="Quantité de ${item.name}">
            <button type="button" data-qty-key="${item.key}" data-delta="-1" aria-label="Retirer">−</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-key="${item.key}" data-delta="1" aria-label="Ajouter">+</button>
          </div>
        </div>
      `).join('')}

      <div class="cart-checkout-fields">
        <div class="field">
          <label for="orderName">Votre nom</label>
          <input type="text" id="orderName" placeholder="Ex. Yasmine K." />
        </div>
        <div class="field">
          <label for="orderPhone">Téléphone</label>
          <input type="tel" id="orderPhone" placeholder="05XX XX XX XX" />
        </div>
        ${state.orderMode === 'livraison' ? `
          <div class="field">
            <label for="orderAddress">Commune / Adresse à Alger</label>
            <input type="text" id="orderAddress" placeholder="Ex. Hydra, Alger Centre, Dély Ibrahim..." />
          </div>
        ` : ''}
      </div>
    `;

    footer.innerHTML = `
      <div class="cart-summary-line">
        <span>Sous-total</span>
        <span>${formatDa(subtotal)}</span>
      </div>
      <div class="cart-summary-line">
        <span>${state.orderMode === 'livraison' ? 'Livraison Alger' : 'Retrait au comptoir'}</span>
        <span>${delivery === 0 ? 'Offerte' : formatDa(delivery)}</span>
      </div>
      <div class="cart-summary-line cart-summary-line--total">
        <span>Total estimé</span>
        <span>${formatDa(total)}</span>
      </div>
      <button type="button" class="btn btn--primary" id="confirmOrderBtn" style="width:100%;">
        Valider la commande
      </button>
    `;

    body.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.orderMode = btn.dataset.mode;
        renderCart();
      });
    });

    body.querySelectorAll('[data-qty-key]').forEach((btn) => {
      btn.addEventListener('click', () => {
        updateQty(btn.dataset.qtyKey, Number(btn.dataset.delta));
      });
    });

    document.getElementById('confirmOrderBtn')?.addEventListener('click', () => {
      const name = document.getElementById('orderName')?.value.trim() || 'Client SushiBall';
      const phone = document.getElementById('orderPhone')?.value.trim() || 'Non précisé';
      const address = document.getElementById('orderAddress')?.value.trim() || 'Retrait au comptoir';
      const ref = `SB${Math.floor(1000 + Math.random() * 9000)}`;

      const lines = state.cart.map((i) => `- ${i.qty}× ${i.name} (${i.variant}) : ${formatDa(i.price * i.qty)}`).join('\n');
      const whatsappText = `Bonjour SushiBall Alger,\nCommande #${ref} (${state.orderMode === 'livraison' ? 'Livraison' : 'À emporter'})\nClient : ${name}\nTél : ${phone}\nAdresse : ${address}\n\n${lines}\n\nTotal estimé : ${formatDa(total)}`;

      state.orderConfirmed = {
        ref,
        summary: `Merci ${name}. Votre sélection de ${state.cart.reduce((s, i) => s + i.qty, 0)} article(s) pour un total de ${formatDa(total)} est prête.`,
        whatsappText
      };
      state.cart = [];
      saveCart();
      updateCartBadge(false);
      renderCart();
    });
  }

  function initCartEvents() {
    document.getElementById('openCartBtn')?.addEventListener('click', openCart);
    document.getElementById('heroOrderBtn')?.addEventListener('click', openCart);
    document.getElementById('menuOpenCartBtn')?.addEventListener('click', openCart);
    document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
    document.getElementById('cartBackdrop')?.addEventListener('click', closeCart);

    // Délégation globale pour tous les boutons [data-quick-add]
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-quick-add]');
      if (!btn) return;
      const itemId = btn.dataset.quickAdd;
      addToCart(itemId, 0);
    });
  }

  /* --------------------------------------------------------------------------
     7. FORMULAIRE DE CONTACT / RÉSERVATION
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('contactFeedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const message = form.message.value.trim();

      if (!name || !phone || !message) {
        feedback.textContent = 'Merci de renseigner votre nom, votre téléphone et votre message.';
        feedback.style.background = '#FDEEEF';
        feedback.style.color = '#991E24';
        feedback.classList.add('visible');
        return;
      }

      feedback.textContent = `Merci ${name} ! Votre demande a bien été enregistrée. Notre équipe SushiBall Alger vous recontactera très rapidement au ${phone}.`;
      feedback.style.background = '#EBF4EE';
      feedback.style.color = '#1F5130';
      feedback.classList.add('visible');
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     8. TOAST & REVEAL AU SCROLL
     -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(text) {
    const toast = document.getElementById('toast');
    const label = document.getElementById('toastText');
    if (!toast || !label) return;
    label.textContent = text;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2400);
  }

  function initRevealObserver() {
    const els = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    els.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     9. BANDEAU D'ANNONCE & CLUB SUSHIBALL
     -------------------------------------------------------------------------- */
  function initAnnouncementBar() {
    const bar = document.getElementById('announcementBar');
    const closeBtn = document.getElementById('closeAnnouncementBtn');
    if (!bar || !closeBtn) return;

    closeBtn.addEventListener('click', () => {
      bar.classList.add('is-hidden');
      document.body.classList.remove('has-announcement');
    });

    window.addEventListener('scroll', () => {
      if (document.body.classList.contains('has-announcement')) {
        bar.classList.toggle('is-hidden', window.scrollY > 48);
      }
    }, { passive: true });
  }

  function initClubForm() {
    const form = document.getElementById('clubForm');
    const feedback = document.getElementById('clubFeedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.email.value.trim();
      if (!email || !email.includes('@')) {
        feedback.textContent = 'Veuillez saisir une adresse e-mail valide.';
        feedback.style.color = '#991E24';
        feedback.classList.add('visible');
        return;
      }
      feedback.textContent = `Bienvenue dans le Club SushiBall ! (${email})`;
      feedback.style.color = '#1F5130';
      feedback.classList.add('visible');
      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     INITIALISATION
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderHighlights();
    initMenuControls();
    renderGallery();
    renderRestaurants();
    initNavigation();
    initAnnouncementBar();
    initCartEvents();
    initContactForm();
    initClubForm();
    updateCartBadge(false);
    initRevealObserver();
    initOceanCanvas();
  });
})();
