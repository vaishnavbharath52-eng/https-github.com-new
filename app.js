const PRODUCTS = [
  {
    id: 'yellow-mustard-oil',
    sku: 'PF-OIL-YMO',
    name: 'Yellow Mustard Oil',
    category: 'oils',
    categoryLabel: 'Edible Oils',
    bestseller: 'Flagship Bestseller',
    isHero: true,
    mediaType: 'image',
    image: './assets/products/illustrative_yellow_mustard_oil.jpg',
    cover: true,
    captionChip: 'Illustrative concept',
    description:
      'Flagship bestselling oil from Prime Fresh Oil Mills, supplied for edible oil brands, FMCG procurement, and private-label bottling.',
    buyerFit: 'Edible oil brands, FMCG companies, commercial kitchens & private-label partners',
    packaging: ['Bulk Tanker / 200L Drum', '15L / 15kg Commercial Tin', 'Private-Label Retail Pack'],
    units: ['Litres', 'Metric Tons (MT)', '15L Tins', '200L Drums'],
    defaultUnit: 'Metric Tons (MT)',
    defaultQty: 5,
    sourceNote: 'Pressed from graded yellow mustard seeds. Image is an illustrative packaging concept; actual mill oil photos pending.'
  },
  {
    id: 'sesame-oil',
    sku: 'PF-OIL-SES',
    name: 'Sesame Oil',
    category: 'oils',
    categoryLabel: 'Edible Oils',
    bestseller: 'Bestseller',
    isHero: false,
    mediaType: 'image',
    image: './assets/products/illustrative_sesame_oil.jpg',
    cover: true,
    captionChip: 'Illustrative concept',
    description:
      'Identified manufacturer bestseller available for bulk wholesale supply and private-label edible oil partnerships.',
    buyerFit: 'Specialty edible oil brands, FMCG food lines & private-label buyers',
    packaging: ['Bulk Tanker / 200L Drum', '15L / 15kg Commercial Tin', 'Private-Label Retail Pack'],
    units: ['Litres', 'Metric Tons (MT)', '15L Tins', '200L Drums'],
    defaultUnit: 'Litres',
    defaultQty: 1000,
    sourceNote: 'Extracted from selected sesame seeds. Image is an illustrative packaging concept; actual mill oil photos pending.'
  },
  {
    id: 'yellow-mustard-seeds',
    sku: 'PF-SEED-YMS',
    name: 'Yellow Mustard Seeds',
    category: 'seeds',
    categoryLabel: 'Oilseeds',
    bestseller: null,
    isHero: false,
    mediaType: 'image',
    image: './assets/products/Yellow_Mustard_Seeds.jpg',
    cover: false,
    captionChip: 'Verified mill photo',
    description:
      'Graded yellow mustard oilseeds used as the raw input for flagship yellow mustard oil pressing and bulk seed trade.',
    buyerFit: 'Oil millers, spice & condiment processors, and wholesale commodity buyers',
    packaging: ['Bulk 50kg PP / Jute Bags', 'Loose Bulk Lot'],
    units: ['Metric Tons (MT)', 'Quintals', '50kg Bags'],
    defaultUnit: 'Metric Tons (MT)',
    defaultQty: 10,
    sourceNote: 'Actual Yellow Mustard Seeds photograph provided in Prime Fresh Oil Mills product assets.'
  },
  {
    id: 'black-mustard-seeds',
    sku: 'PF-SEED-BMS',
    name: 'Black Mustard Seeds',
    category: 'seeds',
    categoryLabel: 'Oilseeds',
    bestseller: null,
    isHero: false,
    mediaType: 'image',
    image: './assets/products/Black_Mustard_Seeds.jpg',
    cover: true,
    captionChip: 'Verified mill photo',
    description:
      'Cleaned black mustard seeds supplied in bulk quantities for oil extraction, spice blending, and food processing.',
    buyerFit: 'Commodity traders, oil extraction units & food ingredient processors',
    packaging: ['Bulk 50kg PP / Jute Bags', 'Loose Bulk Lot'],
    units: ['Metric Tons (MT)', 'Quintals', '50kg Bags'],
    defaultUnit: 'Metric Tons (MT)',
    defaultQty: 10,
    sourceNote: 'Actual Black Mustard Seeds photograph provided in Prime Fresh Oil Mills product assets.'
  },
  {
    id: 'groundnut-seeds',
    sku: 'PF-SEED-GNS',
    name: 'Groundnut Seeds',
    category: 'seeds',
    categoryLabel: 'Oilseeds',
    bestseller: 'Bestseller',
    isHero: false,
    mediaType: 'image',
    image: './assets/products/Groundnut_Seeds.jpg',
    cover: true,
    captionChip: 'Verified mill photo',
    description:
      'Identified bestseller supplied in bulk lots for peanut oil extraction, snack food manufacturing, and wholesale distribution.',
    buyerFit: 'FMCG snack brands, oil processors & bulk agricultural traders',
    packaging: ['Bulk 50kg PP / Jute Bags', 'Custom Bulk Bagging'],
    units: ['Metric Tons (MT)', 'Quintals', '50kg Bags'],
    defaultUnit: 'Metric Tons (MT)',
    defaultQty: 10,
    sourceNote: 'Actual Groundnut Seeds photograph provided in Prime Fresh Oil Mills product assets.'
  },
  {
    id: 'sesame-seeds',
    sku: 'PF-SEED-SES',
    name: 'Sesame Seeds',
    category: 'seeds',
    categoryLabel: 'Oilseeds',
    bestseller: 'Bestseller',
    isHero: false,
    mediaType: 'image',
    image: './assets/products/Sesame_Seeds_Photo_2.jpg',
    cover: false,
    captionChip: 'Verified mill photo',
    description:
      'Identified bestseller white/natural sesame seeds available for oil pressing, bakery/confectionery supply, and bulk trade.',
    buyerFit: 'Food manufacturers, bakery ingredient buyers & sesame oil processors',
    packaging: ['Bulk 25kg / 50kg PP Bags', 'Jute Bags'],
    units: ['Metric Tons (MT)', 'Quintals', '25kg Bags', '50kg Bags'],
    defaultUnit: 'Metric Tons (MT)',
    defaultQty: 5,
    sourceNote: 'Clean verified Sesame Seeds studio photograph from Prime Fresh Oil Mills assets.'
  },
  {
    id: 'black-sesame-seeds',
    sku: 'PF-SEED-BSES',
    name: 'Black Sesame Seeds',
    category: 'seeds',
    categoryLabel: 'Oilseeds',
    bestseller: null,
    isHero: false,
    mediaType: 'image',
    image: './assets/products/Black_Sesame_Seeds.jpg',
    cover: false,
    captionChip: 'Verified mill photo',
    description:
      'Whole black sesame oilseeds prepared for specialty food processing, traditional oil extraction, and wholesale supply.',
    buyerFit: 'Specialty food brands, ingredient traders & oil extractors',
    packaging: ['Bulk 25kg / 50kg PP Bags', 'Jute Bags'],
    units: ['Metric Tons (MT)', 'Quintals', '25kg Bags'],
    defaultUnit: 'Metric Tons (MT)',
    defaultQty: 5,
    sourceNote: 'Actual Black Sesame Seeds photograph provided in Prime Fresh Oil Mills product assets.'
  },
  {
    id: 'yellow-mustard-cake',
    sku: 'PF-CAKE-YMC',
    name: 'Yellow Mustard Cake',
    category: 'cakes',
    categoryLabel: 'De-oiled Cakes',
    bestseller: null,
    isHero: false,
    mediaType: 'image',
    image: './assets/products/Yellow_Mustard_Cake.jpg',
    cover: false,
    captionChip: 'Verified mill photo',
    description:
      'Flaked de-oiled cake co-product obtained from yellow mustard seed pressing, widely sourced for cattle feed and agricultural use.',
    buyerFit: 'Livestock & dairy feed manufacturers, agri-input distributors & solvent extractors',
    packaging: ['Bulk 50kg PP / Jute Bags', 'Loose Bulk Truckload'],
    units: ['Metric Tons (MT)', 'Quintals', '50kg Bags'],
    defaultUnit: 'Metric Tons (MT)',
    defaultQty: 15,
    sourceNote: 'Actual Yellow Mustard Cake photograph provided in Prime Fresh Oil Mills product assets.'
  },
  {
    id: 'black-mustard-cake',
    sku: 'PF-CAKE-BMC',
    name: 'Black Mustard Cake',
    category: 'cakes',
    categoryLabel: 'De-oiled Cakes',
    bestseller: null,
    isHero: false,
    mediaType: 'image',
    image: './assets/products/Black_Mustard_Cake.jpg',
    cover: false,
    captionChip: 'Verified mill photo',
    description:
      'De-oiled cake produced during black mustard seed crushing, supplied in bulk bags for animal feed formulations and manure blends.',
    buyerFit: 'Animal feed mills, agricultural co-operatives & bulk cake traders',
    packaging: ['Bulk 50kg PP / Jute Bags', 'Loose Bulk Truckload'],
    units: ['Metric Tons (MT)', 'Quintals', '50kg Bags'],
    defaultUnit: 'Metric Tons (MT)',
    defaultQty: 15,
    sourceNote: 'Actual Black Mustard Cake photograph provided in Prime Fresh Oil Mills product assets.'
  }
];

const state = {
  activeCategory: 'all',
  searchTerm: '',
  selectedHeroFormat: 'Bulk Tanker / 200L Drum',
  quoteBasket: [
    {
      productId: 'yellow-mustard-oil',
      qty: 5,
      unit: 'Metric Tons (MT)',
      packaging: 'Bulk Tanker / 200L Drum'
    }
  ],
  quoteSectionVisible: false
};

function bind3DTilt(selector) {
  if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  document.querySelectorAll(selector).forEach((card) => {
    if (card.dataset.tiltBound === '1') return;
    card.dataset.tiltBound = '1';
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const px = nx - 0.5;
      const py = ny - 0.5;
      card.style.setProperty('--ry', `${(px * 5.5).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${(-py * 4.5).toFixed(2)}deg`);
      card.style.setProperty('--mx', `${(nx * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${(ny * 100).toFixed(1)}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--rx', '0deg');
    });
  });
}

function initScrollReveals() {
  const targets = document.querySelectorAll('.bestseller-pill, .supply-card, .video-card, .contact-card');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  targets.forEach((el) => el.classList.add('reveal-3d'));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  targets.forEach((el) => io.observe(el));
}

function initBackground3DParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement;

  window.addEventListener(
    'pointermove',
    (e) => {
      const px = e.clientX / (window.innerWidth || 1) - 0.5;
      const py = e.clientY / (window.innerHeight || 1) - 0.5;
      root.style.setProperty('--bg-px', px.toFixed(3));
      root.style.setProperty('--bg-py', py.toFixed(3));
    },
    { passive: true }
  );

  window.addEventListener(
    'scroll',
    () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      root.style.setProperty('--bg-scroll', (window.scrollY / maxScroll).toFixed(3));
    },
    { passive: true }
  );
}

function getFilteredProducts() {
  const term = state.searchTerm.trim().toLowerCase();
  return PRODUCTS.filter((item) => {
    const matchesCategory = state.activeCategory === 'all' || item.category === state.activeCategory;
    const matchesTerm =
      !term ||
      item.name.toLowerCase().includes(term) ||
      item.categoryLabel.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term) ||
      item.buyerFit.toLowerCase().includes(term);
    return matchesCategory && matchesTerm;
  });
}

function isInBasket(productId) {
  return state.quoteBasket.some((entry) => entry.productId === productId);
}

function renderCatalog() {
  const grid = document.getElementById('product-grid');
  const emptyEl = document.getElementById('catalog-empty');
  const items = getFilteredProducts();

  if (items.length === 0) {
    grid.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  grid.innerHTML = items
    .map((item) => {
      const added = isInBasket(item.id);
      const mediaHtml = `<img src="${item.image}" alt="${item.name}" loading="lazy" class="${item.cover ? 'is-cover' : ''}" />`;
      const sourceInsetHtml = item.sourceSeedImage
        ? `
          <div class="card-seed-inset">
            <img src="${item.sourceSeedImage}" alt="${item.sourceSeedLabel}" width="100" height="100" loading="lazy" />
            <span>${item.sourceSeedLabel}</span>
          </div>
        `
        : '';

      return `
        <article class="product-card ${item.isHero ? 'is-hero-sku' : ''}" data-product-id="${item.id}">
          <div class="product-media ${item.cover ? 'is-full-bleed' : ''}">
            <div class="media-badges">
              <span class="media-cat-pill">${item.categoryLabel}</span>
              ${item.bestseller ? `<span class="badge badge-gold">${item.bestseller}</span>` : ''}
            </div>
            ${mediaHtml}
            ${sourceInsetHtml}
            <span class="media-caption-chip">${item.captionChip}</span>
          </div>

          <div class="product-body">
            <div class="product-title-row">
              <h3 class="product-title">${item.name}</h3>
              <span class="product-sku">${item.sku}</span>
            </div>
            <p class="product-desc">${item.description}</p>
            <div class="product-pack-tags">
              ${item.packaging.map((pack) => `<span class="pack-tag">${pack}</span>`).join('')}
            </div>
            <div class="product-actions">
              <button
                type="button"
                class="btn ${added ? 'btn-added' : 'btn-primary'} btn-sm btn-add-quote"
                data-action="toggle-quote"
                data-id="${item.id}"
              >
                ${added ? 'Added to Quote ✓' : '+ Add to Quote'}
              </button>
              <button
                type="button"
                class="btn btn-outline btn-sm"
                data-action="open-details"
                data-id="${item.id}"
              >
                Details
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  bind3DTilt('.product-card');
}

function addOrSelectProduct(productId, customPackaging = null) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.quoteBasket.find((entry) => entry.productId === productId);
  if (!existing) {
    state.quoteBasket.push({
      productId: product.id,
      qty: product.defaultQty,
      unit: product.defaultUnit,
      packaging: customPackaging || product.packaging[0]
    });
  } else if (customPackaging) {
    existing.packaging = customPackaging;
  }

  syncQuoteUI();
}

function removeFromBasket(productId) {
  state.quoteBasket = state.quoteBasket.filter((entry) => entry.productId !== productId);
  syncQuoteUI();
}

function toggleBasketProduct(productId) {
  if (isInBasket(productId)) {
    removeFromBasket(productId);
  } else {
    addOrSelectProduct(productId);
  }
}

function renderBasket() {
  const listEl = document.getElementById('rfq-items-list');
  const emptyEl = document.getElementById('rfq-empty-state');
  const count = state.quoteBasket.length;

  document.getElementById('basket-count').textContent = String(count);
  document.getElementById('header-quote-count').textContent = String(count);
  document.getElementById('mobile-quote-count').textContent = String(count);
  document.getElementById('floating-count').textContent = String(count);

  updateFloatingPillVisibility();

  if (count === 0) {
    listEl.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  listEl.innerHTML = state.quoteBasket
    .map((entry) => {
      const product = PRODUCTS.find((p) => p.id === entry.productId);
      if (!product) return '';

      return `
        <div class="rfq-item-row" data-basket-id="${product.id}">
          <div class="rfq-item-top">
            <span class="rfq-item-title">${product.name} <span class="product-sku">(${product.sku})</span></span>
            <button type="button" class="rfq-remove-btn" data-remove-id="${product.id}" aria-label="Remove ${product.name}">&times;</button>
          </div>
          <div class="rfq-item-controls">
            <div>
              <label for="qty-${product.id}">Est. Quantity</label>
              <input
                type="number"
                id="qty-${product.id}"
                min="1"
                step="1"
                value="${entry.qty}"
                data-field="qty"
                data-id="${product.id}"
              />
            </div>
            <div>
              <label for="unit-${product.id}">Unit</label>
              <select id="unit-${product.id}" data-field="unit" data-id="${product.id}">
                ${product.units
                  .map((u) => `<option value="${u}" ${entry.unit === u ? 'selected' : ''}>${u}</option>`)
                  .join('')}
              </select>
            </div>
            <div>
              <label for="pack-${product.id}">Packaging</label>
              <select id="pack-${product.id}" data-field="packaging" data-id="${product.id}">
                ${product.packaging
                  .map((pack) => `<option value="${pack}" ${entry.packaging === pack ? 'selected' : ''}>${pack}</option>`)
                  .join('')}
              </select>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

function populateQuickAddSelect() {
  const select = document.getElementById('quick-add-select');
  select.innerHTML =
    '<option value="">+ Add a product to your quote...</option>' +
    PRODUCTS.map((p) => `<option value="${p.id}">${p.name} (${p.categoryLabel})</option>`).join('');
}

function syncQuoteUI() {
  renderCatalog();
  renderBasket();
}

function updateFloatingPillVisibility() {
  const pill = document.getElementById('floating-quote-pill');
  const nearTopHero = window.scrollY < 320;
  const shouldHide = state.quoteBasket.length === 0 || state.quoteSectionVisible || nearTopHero;
  pill.classList.toggle('is-hidden', shouldHide);
}

function setActiveCategory(category) {
  state.activeCategory = category;
  document.querySelectorAll('.cat-tab').forEach((tab) => {
    const active = tab.dataset.category === category;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.buyerPreset === category);
  });
  renderCatalog();
}

function openProductModal(productId) {
  const item = PRODUCTS.find((p) => p.id === productId);
  if (!item) return;

  const modal = document.getElementById('product-modal');
  const body = document.getElementById('modal-body');
  const added = isInBasket(item.id);

  body.innerHTML = `
    <div class="modal-product-grid">
      <div class="modal-media-box"><img src="${item.image}" alt="${item.name}" class="${item.cover ? 'is-cover' : ''}" /></div>
      <div>
        <div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.65rem;">
          <span class="badge badge-green">${item.categoryLabel}</span>
          ${item.bestseller ? `<span class="badge badge-gold">${item.bestseller}</span>` : ''}
        </div>
        <h3 id="modal-title" style="font-family:var(--font-display);font-size:1.55rem;margin:0 0 0.25rem;color:var(--green-950);">${item.name}</h3>
        <div class="product-sku" style="margin-bottom:0.85rem;">SKU: ${item.sku}</div>
        <p style="margin:0 0 0.85rem;color:var(--ink-700);font-size:0.94rem;">${item.description}</p>
        <p style="margin:0 0 0.65rem;font-size:0.86rem;"><strong>Ideal for:</strong> ${item.buyerFit}</p>
        <p style="margin:0 0 0.85rem;font-size:0.82rem;color:var(--ink-500);">${item.sourceNote}</p>
        <div class="product-pack-tags" style="margin-bottom:1.15rem;">
          ${item.packaging.map((pack) => `<span class="pack-tag">${pack}</span>`).join('')}
        </div>
        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="modal-add-quote-btn" data-id="${item.id}">
            ${added ? 'Already in Quote — Go to Form' : '+ Add to Quote & Request Pricing'}
          </button>
        </div>
      </div>
    </div>
  `;

  modal.hidden = false;
  document.getElementById('modal-add-quote-btn').addEventListener('click', () => {
    addOrSelectProduct(item.id);
    closeProductModal();
    document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
  });
}

function closeProductModal() {
  document.getElementById('product-modal').hidden = true;
}

function buildRfqText(formValues, refCodeOverride = null) {
  const refCode = refCodeOverride || `PFOM-RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
  const itemLines = state.quoteBasket.map((entry, idx) => {
    const product = PRODUCTS.find((p) => p.id === entry.productId);
    const name = product ? product.name : entry.productId;
    return `${idx + 1}. ${name} — ${entry.qty} ${entry.unit} (${entry.packaging})`;
  });

  const lines = [
    `REQUEST FOR QUOTATION (${refCode})`,
    `To: Prime Fresh Oil Mills (+91 90572 92529 | Puneet2garg@gmail.com)`,
    ``,
    `BUYER DETAILS`,
    `- Contact: ${formValues.buyerName}`,
    `- Company / Brand: ${formValues.companyName}`,
    `- Business Type: ${formValues.buyerType}`,
    `- Phone / WhatsApp: ${formValues.buyerPhone}`,
    formValues.buyerEmail ? `- Email: ${formValues.buyerEmail}` : null,
    formValues.deliveryCity ? `- Delivery Location: ${formValues.deliveryCity}` : null,
    `- Purchase Frequency: ${formValues.supplyFrequency}`,
    `- Sample / Docs: ${formValues.sampleRequest}`,
    ``,
    `REQUESTED PRODUCTS`,
    ...itemLines,
    formValues.buyerNotes ? `\nNOTES\n${formValues.buyerNotes}` : null
  ].filter((line) => line !== null);

  return { refCode, text: lines.join('\n') };
}

function initEvents() {
  // Mobile drawer toggle
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  menuBtn.addEventListener('click', () => {
    const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!isExpanded));
    drawer.hidden = isExpanded;
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuBtn.setAttribute('aria-expanded', 'false');
      drawer.hidden = true;
    });
  });

  // Hero format chips with smooth 3D card depth shift
  const heroWrap = document.getElementById('hero-studio-wrap');
  const heroFormatTag = document.getElementById('hero-format-tag');
  document.querySelectorAll('[data-hero-format]').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.selectedHeroFormat = chip.dataset.heroFormat;
      if (heroFormatTag) heroFormatTag.textContent = chip.dataset.heroFormat;
      if (heroWrap) {
        heroWrap.classList.add('is-switching');
        setTimeout(() => heroWrap.classList.remove('is-switching'), 320);
      }
      document.querySelectorAll('[data-hero-format]').forEach((el) => {
        el.classList.toggle('is-active', el === chip);
      });
    });
  });

  // Hero CTAs -> pre-select Yellow Mustard Oil with selected format & jump to quote
  const triggerHeroQuote = () => {
    addOrSelectProduct('yellow-mustard-oil', state.selectedHeroFormat);
    document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
  };
  document.getElementById('hero-request-quote-btn').addEventListener('click', triggerHeroQuote);
  document.getElementById('hero-card-add-btn').addEventListener('click', triggerHeroQuote);

  // Category tabs
  document.querySelectorAll('.cat-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      setActiveCategory(tab.dataset.category);
    });
  });

  // Buyer preset filters
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveCategory(btn.dataset.buyerPreset);
    });
  });

  // Bestseller strip jumps
  document.querySelectorAll('[data-filter-jump]').forEach((pill) => {
    pill.addEventListener('click', () => {
      const cat = pill.dataset.filterJump || 'all';
      const search = pill.dataset.searchTerm || '';
      state.searchTerm = search;
      document.getElementById('catalog-search').value = search;
      setActiveCategory(cat);
    });
  });

  // Footer category jumps
  document.querySelectorAll('[data-footer-cat]').forEach((link) => {
    link.addEventListener('click', () => {
      state.searchTerm = '';
      document.getElementById('catalog-search').value = '';
      setActiveCategory(link.dataset.footerCat);
    });
  });

  // Search input
  document.getElementById('catalog-search').addEventListener('input', (e) => {
    state.searchTerm = e.target.value;
    renderCatalog();
  });

  document.getElementById('reset-catalog-btn').addEventListener('click', () => {
    state.searchTerm = '';
    document.getElementById('catalog-search').value = '';
    setActiveCategory('all');
  });

  // Product grid delegation
  document.getElementById('product-grid').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    if (action === 'toggle-quote') {
      toggleBasketProduct(id);
    } else if (action === 'open-details') {
      openProductModal(id);
    }
  });

  // Basket interactions
  const basketList = document.getElementById('rfq-items-list');
  basketList.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('[data-remove-id]');
    if (removeBtn) {
      removeFromBasket(removeBtn.dataset.removeId);
    }
  });

  basketList.addEventListener('input', (e) => {
    const field = e.target.dataset.field;
    const id = e.target.dataset.id;
    if (!field || !id) return;
    const item = state.quoteBasket.find((entry) => entry.productId === id);
    if (!item) return;
    if (field === 'qty') {
      item.qty = Math.max(1, Number(e.target.value) || 1);
    } else {
      item[field] = e.target.value;
    }
  });

  document.getElementById('clear-basket-btn').addEventListener('click', () => {
    state.quoteBasket = [];
    syncQuoteUI();
  });

  document.getElementById('add-hero-default-btn').addEventListener('click', () => {
    addOrSelectProduct('yellow-mustard-oil');
  });

  document.getElementById('quick-add-btn').addEventListener('click', () => {
    const select = document.getElementById('quick-add-select');
    if (select.value) {
      addOrSelectProduct(select.value);
      select.value = '';
    }
  });

  // Modal close handlers
  document.getElementById('modal-close-btn').addEventListener('click', closeProductModal);
  document.getElementById('product-modal').addEventListener('click', (e) => {
    if (e.target.id === 'product-modal') closeProductModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProductModal();
  });

  // Quote Form Submission (Validates & submits to /api/quote when available, with clean static fallback)
  const form = document.getElementById('quote-form');
  const errorBox = document.getElementById('form-error');
  const resultCard = document.getElementById('rfq-result-card');
  const submitBtn = form.querySelector('button[type="submit"]');
  const defaultSubmitHtml = submitBtn.innerHTML;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errorBox.hidden = true;

    const formData = new FormData(form);
    const values = Object.fromEntries(formData.entries());

    if (state.quoteBasket.length === 0) {
      errorBox.textContent = 'Please add at least one product to your quote basket before generating the RFQ.';
      errorBox.hidden = false;
      return;
    }

    const phoneDigits = (values.buyerPhone || '').replace(/\D/g, '');
    if (!values.buyerName.trim() || !values.companyName.trim() || phoneDigits.length < 7) {
      errorBox.textContent = 'Please enter your Full Name, Company / Brand Name, and a valid Phone / WhatsApp Number.';
      errorBox.hidden = false;
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting Quotation Request...';

    let serverRefCode = null;
    let deliveryMode = 'static';

    try {
      const response = await fetch('./api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          items: state.quoteBasket
        })
      });

      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await response.json();
        if (!response.ok || !data.ok) {
          errorBox.textContent = data.error || 'Could not validate your quotation request. Please check your entries.';
          errorBox.hidden = false;
          submitBtn.disabled = false;
          submitBtn.innerHTML = defaultSubmitHtml;
          return;
        }
        serverRefCode = data.refCode;
        deliveryMode = data.mode || 'backend';
      }
    } catch {
      // Static-only host or offline preview: fall back cleanly to client-side RFQ generation.
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = defaultSubmitHtml;
    }

    const { refCode, text } = buildRfqText(values, serverRefCode);
    document.getElementById('rfq-ref-code').textContent = refCode;
    document.getElementById('rfq-preview-text').textContent = text;

    const resultBadge = document.getElementById('rfq-result-badge');
    const resultHeading = document.getElementById('rfq-result-heading');
    const resultDesc = document.getElementById('rfq-result-desc');

    if (deliveryMode === 'backend' || deliveryMode === 'serverless') {
      resultBadge.textContent = 'RFQ Recorded';
      resultHeading.textContent = 'Quotation Request Submitted & Confirmed';
      resultDesc.textContent =
        'Your inquiry has been validated and logged by the quotation backend. You can also copy or send a copy via WhatsApp or Email below.';
    } else {
      resultBadge.textContent = 'RFQ Prepared';
      resultHeading.textContent = 'Your Quotation Request is Ready';
      resultDesc.textContent =
        'Running in static frontend mode. Copy the formatted RFQ below or send it directly to Prime Fresh Oil Mills via WhatsApp or Email.';
    }

    const encoded = encodeURIComponent(text);
    document.getElementById('whatsapp-rfq-link').href = `https://wa.me/919057292529?text=${encoded}`;
    document.getElementById('email-rfq-link').href =
      `mailto:Puneet2garg@gmail.com?subject=${encodeURIComponent(`Bulk Quote Inquiry (${refCode}) - ${values.companyName}`)}&body=${encoded}`;

    resultCard.hidden = false;
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  document.getElementById('copy-rfq-btn').addEventListener('click', async () => {
    const text = document.getElementById('rfq-preview-text').textContent;
    const btn = document.getElementById('copy-rfq-btn');
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copied ✓';
      setTimeout(() => {
        btn.textContent = 'Copy RFQ Text';
      }, 2000);
    } catch {
      btn.textContent = 'Select & Copy Manually';
    }
  });

  document.getElementById('edit-rfq-btn').addEventListener('click', () => {
    resultCard.hidden = true;
  });

  // Hide floating pill when quote section is visible
  const quoteSection = document.getElementById('quote');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        state.quoteSectionVisible = entries[0].isIntersecting;
        updateFloatingPillVisibility();
      },
      { threshold: 0.12 }
    );
    observer.observe(quoteSection);
  }
  window.addEventListener('scroll', updateFloatingPillVisibility, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
  bind3DTilt('.hero-showcase-card, .supply-card');
  initScrollReveals();
  initBackground3DParallax();
  populateQuickAddSelect();
  initEvents();
  syncQuoteUI();
});
