/**
 * LITTLE MISSCHEF MUMBAI — Cloud Kitchen Catalogue & WhatsApp Enquiry Engine
 * Brand Reference: @__littlemisschef__ by Chef Aashna Tulsiani
 */

const LMC_CONFIG = {
  // Client WhatsApp number in international digits only (country code 91 + 10-digit mobile).
  // Update these 12 digits with the exact number from @__littlemisschef__'s bio, or pass ?wa=91XXXXXXXXXX in URL.
  whatsappNumber: '919820000000',
  brandName: 'Little MissChef',
  instagramHandle: '@__littlemisschef__',
  storageKey: 'lmc_mumbai_tasting_tray_v1'
};

function getTargetWhatsAppNumber() {
  const params = new URLSearchParams(window.location.search);
  const override = params.get('wa');
  if (override && /^\d{10,15}$/.test(override.trim())) {
    return override.trim();
  }
  return LMC_CONFIG.whatsappNumber.replace(/\D/g, '');
}

function formatINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN');
}

/* ==========================================================================
   AUTHENTIC CLOUD KITCHEN CATALOGUE DATASET
   ========================================================================== */
const CATALOGUE_ITEMS = [
  {
    id: 'chantilly-strawberry-gateau',
    title: 'Chantilly Strawberry Crown Gateau',
    category: 'desserts',
    tags: ['desserts', 'gifting'],
    categoryLabel: 'Couverture & Cream Gateau',
    badge: 'Atelier Signature',
    featured: true,
    egglessReady: true,
    express24h: false,
    leadTime: '24–48h Notice',
    image: 'assets/menu/strawberry-chantilly-gateau.jpg',
    shortDesc: 'Light vanilla bean sponge layered with house berry compote and Madagascar vanilla Chantilly, piped vintage Lambeth-style and crowned edge-to-edge with fresh glazed strawberries.',
    provenance: 'Madagascar bourbon vanilla pods, fresh Mahabaleshwar strawberries, whipping cream, unbleached pastry flour.',
    storageNote: 'Keep refrigerated at 4°C; bring out 12 minutes prior to slicing.',
    variants: [
      { id: '650g', label: '650g Oblong', serves: 'Serves 6–8', price: 1850 },
      { id: '1200g', label: '1.2 kg Celebration Slab', serves: 'Serves 12–15', price: 3250 }
    ]
  },
  {
    id: 'birchwood-cheese-platter',
    title: 'The Signature Birchwood Cheese & Grazing Board',
    category: 'cheese-grazing',
    tags: ['cheese-grazing', 'gifting'],
    categoryLabel: 'Artisanal Cheeseboard',
    badge: 'Host Favourite',
    featured: true,
    egglessReady: true,
    express24h: true,
    leadTime: '24h Notice',
    image: 'assets/menu/artisanal-cheese-platter.jpg',
    shortDesc: 'Curated birchwood board with rosemary-rolled chèvre logs, aged cheddar and brie wedges, pistachio-cranberry cheese truffles, seeded crackers, black grapes, apricots, olives, and spiced fig preserve.',
    provenance: 'Artisanal Indian & European creamery cheeses, California pistachios, house-baked multigrain crackers, raw honeycomb.',
    storageNote: 'Arrives chilled and ready to host; allow cheeses 15 minutes at room temperature before serving.',
    variants: [
      { id: 'petite', label: 'Hostess Board (11")', serves: '4–6 Guests', price: 2950 },
      { id: 'grand', label: 'Grand Soirée Board (15")', serves: '10–14 Guests', price: 5400 }
    ]
  },
  {
    id: 'belgian-rose-fudge-cake',
    title: 'Belgian Couverture Rose & Pistachio Fudge Cake',
    category: 'desserts',
    tags: ['desserts'],
    categoryLabel: 'Callebaut 54.5% Cake',
    badge: 'Callebaut 54.5%',
    featured: false,
    egglessReady: true,
    express24h: true,
    leadTime: '24h Notice',
    image: 'assets/menu/belgian-rose-fudge-cake.jpg',
    shortDesc: 'Moist dark chocolate sponge folded with whipped 54.5% Belgian Callebaut couverture ganache, finished with vintage ribbon piping, organic Damascus rose petals, and roasted pistachio dust.',
    provenance: 'Authentic Belgian Callebaut 54.5% dark couverture buttons, Dutch-process cocoa, edible dried rose petals.',
    storageNote: 'Best enjoyed slightly cool of room temperature so the couverture ganache stays velvety.',
    variants: [
      { id: '550g', label: '550g Vintage Square', serves: 'Serves 5–6', price: 1550 },
      { id: '1kg', label: '1 kg Celebration Square', serves: 'Serves 10–12', price: 2750 }
    ]
  },
  {
    id: 'gold-jarred-dips-quartet',
    title: 'Gold-Jarred Artisanal Dip Quartet',
    category: 'dips-savoury',
    tags: ['dips-savoury', 'gifting'],
    categoryLabel: 'Small-Batch Glass Jars',
    badge: 'Gifting Bestseller',
    featured: false,
    egglessReady: true,
    express24h: true,
    leadTime: '24h Notice',
    image: 'assets/menu/gourmet-dips-quartet.jpg',
    shortDesc: 'Hand-filled glass jars sealed with gleaming gold lids and petal-blush bands: Truffle Herb Labneh, Roasted Red Pepper Walnut Muhammara, Confit Garlic Chilli Hummus, and Basil Pesto Cream Cheese.',
    provenance: 'Cold-pressed extra virgin olive oil, slow-roasted bell peppers, hung curd labneh, toasted walnuts, accompanied by sesame lavash.',
    storageNote: 'Refrigerate up to 6 days; zero artificial stabilisers or preservatives.',
    variants: [
      { id: 'trio', label: 'Trio Flight (3 × 150g)', serves: 'With Lavash Crisps', price: 1150 },
      { id: 'quartet', label: 'Host Quartet (4 × 150g)', serves: 'With Lavash & Pita', price: 1480 }
    ]
  },
  {
    id: 'brioche-grazing-sliders-box',
    title: 'Mini Brioche Grazing Sliders & Saffron Aioli Box',
    category: 'cheese-grazing',
    tags: ['cheese-grazing'],
    categoryLabel: 'Savoury Party Grazing',
    badge: 'Soirée Ready',
    featured: false,
    egglessReady: true,
    express24h: true,
    leadTime: '24h Notice',
    image: 'assets/menu/grazing-sliders-spread.jpg',
    shortDesc: 'Soft sesame-topped mini brioche grazing sliders paired with spiced herb fillings, microgreens, saffron-garlic dip, and savoury canapé tartlets styled for effortless cocktail hosting.',
    provenance: 'House-proofed butter brioche buns, fresh garden herbs, slow-confit garlic & saffron emulsion.',
    storageNote: 'Best served within 4 hours of dispatch; sliders can be lightly warmed while dips stay chilled.',
    variants: [
      { id: 'box8', label: 'Box of 8 Sliders + 2 Dips', serves: '4–6 Guests', price: 1650 },
      { id: 'box16', label: 'Platter of 16 + 3 Dips', serves: '8–12 Guests', price: 3100 }
    ]
  },
  {
    id: 'molten-callebaut-cookies',
    title: 'Molten Callebaut Chunk Skillet Cookies',
    category: 'desserts',
    tags: ['desserts'],
    categoryLabel: 'Small-Batch Bake',
    badge: 'Warm Gooey Centre',
    featured: false,
    egglessReady: true,
    express24h: true,
    leadTime: 'Same-Day / 24h',
    image: 'assets/menu/molten-callebaut-cookie.jpg',
    shortDesc: 'Thick golden-brown brown-butter cookies studded with pools of dark and milk Belgian Callebaut couverture callets and finished with a pinch of flaky sea salt.',
    provenance: 'Cultured brown butter, Belgian dark & milk chocolate callets, demerara cane sugar, flaky sea salt.',
    storageNote: 'Warm for 12 seconds before serving to restore molten couverture pools.',
    variants: [
      { id: 'box4', label: 'Box of 4 NYC Cookies', serves: '110g each', price: 780 },
      { id: 'box8', label: 'Box of 8 NYC Cookies', serves: 'Shareable Box', price: 1480 },
      { id: 'skillet', label: '7" Deep Cookie Skillet', serves: 'Serves 4–6', price: 1250 }
    ]
  },
  {
    id: 'belgian-ganache-cupcakes',
    title: 'Dark Belgian Ganache Rosette Cupcakes',
    category: 'desserts',
    tags: ['desserts'],
    categoryLabel: 'Patisserie Box',
    badge: 'Silky Ganache',
    featured: false,
    egglessReady: true,
    express24h: true,
    leadTime: '24h Notice',
    image: 'assets/menu/belgian-ganache-cupcakes.jpg',
    shortDesc: 'Tender dark cocoa sponge cupcakes crowned with tall hand-piped swirls of glossy Belgian dark chocolate ganache and optional Biscoff or berry-compote centres.',
    provenance: '54.5% Belgian dark chocolate, French cocoa powder, pure vanilla extract.',
    storageNote: 'Store in cool dry room or chill; allow 10 minutes before serving for soft ganache texture.',
    variants: [
      { id: 'box6', label: 'Box of 6 Cupcakes', serves: '6 Pieces', price: 890 },
      { id: 'box12', label: 'Box of 12 Assorted', serves: '12 Pieces', price: 1680 }
    ]
  },
  {
    id: 'brownie-persian-teacake-tower',
    title: 'Fudge Brownies, Persian Rose Tea-Cake & Focaccia Box',
    category: 'desserts',
    tags: ['desserts', 'gifting'],
    categoryLabel: 'High-Tea Assortment',
    badge: 'Afternoon Tea',
    featured: false,
    egglessReady: true,
    express24h: true,
    leadTime: '24h Notice',
    image: 'assets/menu/brownie-teacake-tower.jpg',
    shortDesc: 'An indulgent afternoon high-tea assortment pairing crinkle-top Callebaut walnut brownies, citrus-pistachio & blueberry rose tea-cake slices, and warm herb garlic brioche knots.',
    provenance: 'Belgian chocolate fudge, ground Iranian almonds & pistachios, fresh blueberries, cold-pressed olive oil.',
    storageNote: 'Ideal for Mumbai afternoon high-tea gatherings, office celebrations, and hostess gifts.',
    variants: [
      { id: 'tasting8', label: 'High-Tea Box (8 Pcs)', serves: '4 Guests', price: 1280 },
      { id: 'tower18', label: 'Hostess Assortment (18 Pcs)', serves: '8–10 Guests', price: 2650 }
    ]
  },
  {
    id: 'herb-medallions-chipotle-dip',
    title: 'Crisp Herb Medallions & Roasted Garlic Chipotle Dip',
    category: 'dips-savoury',
    tags: ['dips-savoury'],
    categoryLabel: 'Savoury Appetiser',
    badge: 'House Dip Pairing',
    featured: false,
    egglessReady: true,
    express24h: true,
    leadTime: '24h Notice',
    image: 'assets/menu/artisan-herb-dip.jpg',
    shortDesc: 'Golden pan-seared garden herb & chickpea-pistachio medallions served with a generous tub of smoky roasted garlic, red chilli, and sun-dried tomato cream dip.',
    provenance: 'Fresh coriander, mint, roasted garlic cloves, smoked red pepper emulsion.',
    storageNote: 'Crisp medallions briefly on a dry skillet or air-fryer for 2 minutes; serve dip chilled.',
    variants: [
      { id: 'set12', label: '12 Medallions + 200g Dip', serves: '4 Guests', price: 980 },
      { id: 'set24', label: '24 Medallions + 2 Dips', serves: '8 Guests', price: 1850 }
    ]
  },
  {
    id: 'festive-fondue-grazing-hamper',
    title: 'Oxblood Festive Grazing & Belgian Fondue Hamper',
    category: 'cheese-grazing',
    tags: ['cheese-grazing', 'gifting'],
    categoryLabel: 'Luxury Gifting & Hosting',
    badge: 'Bespoke Gifting',
    featured: false,
    egglessReady: true,
    express24h: false,
    leadTime: '48h Notice',
    image: 'assets/menu/festive-grazing-spread.jpg',
    shortDesc: 'Signature mulberry-oxblood gifting & celebration hamper curated with a Belgian chocolate fondue jar, two gold-lidded savoury dips, cheese truffles, seeded crackers, and walnut fudge brownies.',
    provenance: 'Presented with blush tissue, custom wax-sealed gift note, and satin ribbon—customisable for Diwali, Christmas, or wedding hampers.',
    storageNote: 'Bulk corporate and wedding custom branding accepted with 5–7 days advance notice.',
    variants: [
      { id: 'classic-hamper', label: 'Signature Oxblood Hamper', serves: '5 Artisanal Items', price: 2450 },
      { id: 'grand-crate', label: 'Grand Celebration Crate', serves: '9 Items + Mini Cake', price: 4600 }
    ]
  }
];

/* ==========================================================================
   APPLICATION STATE
   ========================================================================== */
const state = {
  activeCategory: 'all',
  searchQuery: '',
  onlyEggless: false,
  onlyExpress: false,
  selectedVariants: {}, // { [itemId]: variantId }
  tray: [] // [{ itemId, variantId, qty }]
};

// Initialize default selected variant for each dish
CATALOGUE_ITEMS.forEach(item => {
  state.selectedVariants[item.id] = item.variants[0].id;
});

function loadTrayFromStorage() {
  try {
    const raw = localStorage.getItem(LMC_CONFIG.storageKey);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      state.tray = parsed.filter(entry =>
        entry &&
        typeof entry.itemId === 'string' &&
        typeof entry.variantId === 'string' &&
        Number(entry.qty) > 0 &&
        CATALOGUE_ITEMS.some(i => i.id === entry.itemId)
      );
    }
  } catch (_) {
    state.tray = [];
  }
}

function saveTrayToStorage() {
  try {
    localStorage.setItem(LMC_CONFIG.storageKey, JSON.stringify(state.tray));
  } catch (_) {
    // Ignore storage quota errors in private mode
  }
}

/* ==========================================================================
   CATALOGUE FILTERING & RENDERING
   ========================================================================== */
function getFilteredItems() {
  const q = state.searchQuery.trim().toLowerCase();

  return CATALOGUE_ITEMS.filter(item => {
    const matchesCat =
      state.activeCategory === 'all' ||
      item.category === state.activeCategory ||
      item.tags.includes(state.activeCategory);

    if (!matchesCat) return false;
    if (state.onlyEggless && !item.egglessReady) return false;
    if (state.onlyExpress && !item.express24h) return false;

    if (q) {
      const haystack = [
        item.title,
        item.categoryLabel,
        item.shortDesc,
        item.provenance,
        item.badge
      ].join(' ').toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });
}

function updateCategoryCounts() {
  const categories = ['all', 'desserts', 'cheese-grazing', 'dips-savoury', 'gifting'];
  categories.forEach(cat => {
    const el = document.querySelector(`[data-count-for="${cat}"]`);
    if (!el) return;
    const count = CATALOGUE_ITEMS.filter(item =>
      cat === 'all' ? true : (item.category === cat || item.tags.includes(cat))
    ).length;
    el.textContent = String(count);
  });
}

function renderCatalogue() {
  const grid = document.getElementById('catalogue-grid');
  const emptyEl = document.getElementById('catalogue-empty');
  if (!grid || !emptyEl) return;

  const items = getFilteredItems();

  if (items.length === 0) {
    grid.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;

  const isDefaultAllView =
    state.activeCategory === 'all' &&
    !state.searchQuery.trim() &&
    !state.onlyEggless &&
    !state.onlyExpress;

  grid.innerHTML = items.map(item => {
    const currentVariantId = state.selectedVariants[item.id] || item.variants[0].id;
    const activeVariant = item.variants.find(v => v.id === currentVariantId) || item.variants[0];
    const featuredClass = (isDefaultAllView && item.featured) ? 'dish-folio--featured' : '';

    const variantButtonsHtml = item.variants.map(v => {
      const isAct = v.id === activeVariant.id;
      return `
        <button type="button"
                class="variant-pill ${isAct ? 'is-active' : ''}"
                data-action="select-variant"
                data-item-id="${item.id}"
                data-variant-id="${v.id}"
                aria-pressed="${isAct}">
          ${v.label}
        </button>
      `;
    }).join('');

    return `
      <article class="dish-folio ${featuredClass}" data-dish-card="${item.id}">
        <div class="dish-folio__media">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
          <div class="dish-folio__badges">
            <span class="folio-tag">${item.badge}</span>
            ${item.egglessReady ? '<span class="folio-tag folio-tag--veg">Eggless Option</span>' : ''}
          </div>
          <button type="button"
                  class="dish-folio__inspect"
                  data-action="open-modal"
                  data-item-id="${item.id}">
            Tasting Notes
          </button>
        </div>

        <div class="dish-folio__body">
          <div class="dish-folio__meta-top">
            <span class="dish-folio__cat">${item.categoryLabel}</span>
            <span class="dish-folio__leadtime">${item.leadTime}</span>
          </div>

          <h3 class="dish-folio__title">${item.title}</h3>
          <p class="dish-folio__desc">${item.shortDesc}</p>

          <div class="variant-selector">
            <span class="variant-selector__label">Select Portion / Format</span>
            <div class="variant-pills">
              ${variantButtonsHtml}
            </div>
          </div>

          <div class="dish-folio__footer">
            <div class="dish-price-block">
              <span class="dish-price">${formatINR(activeVariant.price)}</span>
              <span class="dish-serves">${activeVariant.serves}</span>
            </div>

            <div class="dish-actions">
              <button type="button"
                      class="btn-quick-wa"
                      data-action="quick-wa"
                      data-item-id="${item.id}"
                      title="Send quick WhatsApp enquiry for this item">
                Enquire
              </button>
              <button type="button"
                      class="btn-add-tray"
                      data-action="add-tray"
                      data-item-id="${item.id}">
                + Add to Tray
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

/* ==========================================================================
   TASTING TRAY & WHATSAPP MESSAGE BUILDER
   ========================================================================== */
function addToTray(itemId, variantId, qtyToAdd = 1) {
  const item = CATALOGUE_ITEMS.find(i => i.id === itemId);
  if (!item) return;

  const chosenVarId = variantId || state.selectedVariants[itemId] || item.variants[0].id;
  const variant = item.variants.find(v => v.id === chosenVarId) || item.variants[0];

  const existing = state.tray.find(e => e.itemId === itemId && e.variantId === variant.id);
  if (existing) {
    existing.qty += qtyToAdd;
  } else {
    state.tray.push({
      itemId: item.id,
      variantId: variant.id,
      qty: qtyToAdd
    });
  }

  saveTrayToStorage();
  updateTrayUI();
  showToast(`Added "${item.title}" (${variant.label}) to your Tasting Tray`);
}

function updateTrayQty(index, delta) {
  const entry = state.tray[index];
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    state.tray.splice(index, 1);
  }
  saveTrayToStorage();
  updateTrayUI();
}

function getTrayTotals() {
  let count = 0;
  let subtotal = 0;
  const detailed = [];

  state.tray.forEach((entry, index) => {
    const item = CATALOGUE_ITEMS.find(i => i.id === entry.itemId);
    if (!item) return;
    const variant = item.variants.find(v => v.id === entry.variantId) || item.variants[0];
    const lineTotal = variant.price * entry.qty;
    count += entry.qty;
    subtotal += lineTotal;
    detailed.push({ index, item, variant, qty: entry.qty, lineTotal });
  });

  return { count, subtotal, detailed };
}

function buildTrayWhatsAppMessage() {
  const { detailed, subtotal } = getTrayTotals();
  const name = (document.getElementById('cust-name')?.value || '').trim();
  const mode = (document.getElementById('cust-mode')?.value || 'Mumbai Delivery').trim();
  const area = (document.getElementById('cust-area')?.value || '').trim();
  const dateVal = (document.getElementById('cust-date')?.value || '').trim();
  const notes = (document.getElementById('cust-notes')?.value || '').trim();

  const lines = [
    `Hello Little MissChef Kitchen!`,
    `I would like to enquire about ordering from your Mumbai catalogue:`,
    ``
  ];

  if (detailed.length > 0) {
    lines.push(`*SELECTED TASTING TRAY:*`);
    detailed.forEach((row, i) => {
      lines.push(`${i + 1}. ${row.item.title} — ${row.variant.label} x ${row.qty} (${formatINR(row.lineTotal)})`);
    });
    lines.push(`Estimated Menu Total: *${formatINR(subtotal)}*`);
    lines.push(``);
  } else {
    lines.push(`I would like to check live menu availability & custom options.`);
    lines.push(``);
  }

  lines.push(`*DISPATCH DETAILS:*`);
  if (name) lines.push(`• Name: ${name}`);
  lines.push(`• Fulfilment: ${mode}`);
  if (area) lines.push(`• Mumbai Locality: ${area}`);
  if (dateVal) lines.push(`• Preferred Date: ${dateVal}`);
  if (notes) lines.push(`• Custom / Dietary Notes: ${notes}`);

  lines.push(``);
  lines.push(`Please confirm availability and delivery details. Thank you!`);

  return lines.join('\n');
}

function openWhatsAppWithText(messageText) {
  const phone = getTargetWhatsAppNumber();
  const encoded = encodeURIComponent(messageText);
  const url = `https://wa.me/${phone}?text=${encoded}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function updateTrayUI() {
  const { count, subtotal, detailed } = getTrayTotals();

  const navCount = document.getElementById('nav-tray-count');
  const floatingBar = document.getElementById('floating-tray-bar');
  const barCount = document.getElementById('bar-tray-count');
  const barTotal = document.getElementById('bar-tray-total');

  if (navCount) navCount.textContent = String(count);
  if (floatingBar) {
    floatingBar.hidden = count === 0;
  }
  if (barCount) {
    barCount.textContent = `${count} ${count === 1 ? 'Preparation' : 'Preparations'} in Tray`;
  }
  if (barTotal) {
    barTotal.textContent = formatINR(subtotal);
  }

  const emptyBlock = document.getElementById('tray-empty');
  const itemsWrap = document.getElementById('tray-items-wrap');
  const listEl = document.getElementById('tray-list');
  const subtotalEl = document.getElementById('tray-subtotal');

  if (emptyBlock && itemsWrap) {
    emptyBlock.hidden = detailed.length > 0;
    itemsWrap.hidden = detailed.length === 0;
  }

  if (subtotalEl) {
    subtotalEl.textContent = formatINR(subtotal);
  }

  if (listEl) {
    listEl.innerHTML = detailed.map(row => `
      <li class="tray-item">
        <img src="${row.item.image}" alt="${row.item.title}">
        <div>
          <p class="tray-item__title">${row.item.title}</p>
          <span class="tray-item__variant">${row.variant.label} (${row.variant.serves})</span>
          <span class="tray-item__price">${formatINR(row.lineTotal)}</span>
        </div>
        <div class="tray-item__controls" aria-label="Quantity controls">
          <button type="button" class="qty-btn" data-tray-idx="${row.index}" data-tray-delta="-1" aria-label="Decrease quantity">&minus;</button>
          <span class="qty-val">${row.qty}</span>
          <button type="button" class="qty-btn" data-tray-idx="${row.index}" data-tray-delta="1" aria-label="Increase quantity">+</button>
        </div>
      </li>
    `).join('');
  }

  refreshWhatsAppPreview();
}

function refreshWhatsAppPreview() {
  const previewEl = document.getElementById('wa-message-preview');
  if (previewEl) {
    previewEl.textContent = buildTrayWhatsAppMessage();
  }
}

/* ==========================================================================
   DRAWER, MODAL & TOAST CONTROLS
   ========================================================================== */
function openTrayDrawer() {
  const drawer = document.getElementById('tray-drawer');
  const backdrop = document.getElementById('tray-backdrop');
  if (!drawer || !backdrop) return;
  refreshWhatsAppPreview();
  backdrop.hidden = false;
  drawer.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeTrayDrawer() {
  const drawer = document.getElementById('tray-drawer');
  const backdrop = document.getElementById('tray-backdrop');
  if (!drawer || !backdrop) return;
  drawer.hidden = true;
  backdrop.hidden = true;
  document.body.style.overflow = '';
}

function openDishModal(itemId) {
  const item = CATALOGUE_ITEMS.find(i => i.id === itemId);
  if (!item) return;

  const modal = document.getElementById('dish-modal');
  const backdrop = document.getElementById('dish-modal-backdrop');
  const content = document.getElementById('dish-modal-content');
  if (!modal || !backdrop || !content) return;

  const currentVarId = state.selectedVariants[item.id] || item.variants[0].id;
  const activeVariant = item.variants.find(v => v.id === currentVarId) || item.variants[0];

  const modalVariantsHtml = item.variants.map(v => `
    <button type="button"
            class="variant-pill ${v.id === activeVariant.id ? 'is-active' : ''}"
            data-modal-variant="${v.id}"
            data-modal-item="${item.id}">
      ${v.label} — ${formatINR(v.price)}
    </button>
  `).join('');

  content.innerHTML = `
    <div class="dish-modal__img-wrap">
      <img src="${item.image}" alt="${item.title}">
    </div>
    <div class="dish-modal__details">
      <span class="folio-label">${item.categoryLabel} // ${item.leadTime}</span>
      <h2 class="dish-folio__title" id="modal-dish-title">${item.title}</h2>
      <p class="dish-folio__desc">${item.shortDesc}</p>

      <div class="dish-modal__specs">
        <div><strong>Ingredients &amp; Craft:</strong> ${item.provenance}</div>
        <div><strong>Serving &amp; Care:</strong> ${item.storageNote}</div>
        <div><strong>Dietary Flexibility:</strong> ${item.egglessReady ? 'Available in 100% Eggless preparation upon request.' : 'Prepared according to classic patisserie recipe.'}</div>
      </div>

      <div class="variant-selector">
        <span class="variant-selector__label">Choose Portion / Format</span>
        <div class="variant-pills">
          ${modalVariantsHtml}
        </div>
      </div>

      <div class="dish-folio__footer">
        <div class="dish-price-block">
          <span class="dish-price" id="modal-live-price">${formatINR(activeVariant.price)}</span>
          <span class="dish-serves" id="modal-live-serves">${activeVariant.serves}</span>
        </div>
        <div class="dish-actions">
          <button type="button" class="btn-quick-wa" data-modal-quick-wa="${item.id}">Enquire on WhatsApp</button>
          <button type="button" class="btn-add-tray" data-modal-add="${item.id}">+ Add to Tray</button>
        </div>
      </div>
    </div>
  `;

  backdrop.hidden = false;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeDishModal() {
  const modal = document.getElementById('dish-modal');
  const backdrop = document.getElementById('dish-modal-backdrop');
  if (!modal || !backdrop) return;
  modal.hidden = true;
  backdrop.hidden = true;
  document.body.style.overflow = '';
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('atelier-toast');
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 3000);
}

/* ==========================================================================
   DIORAMA MOTION — One Orchestrated Scroll Parallax + Section Reveals
   ========================================================================== */
function initDioramaParallax() {
  const scene = document.querySelector('.diorama-scene');
  if (!scene) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const layers = scene.querySelectorAll('.diorama-layer[data-depth]');

  function onScroll() {
    if (window.innerWidth <= 720) return;
    const scrollY = window.scrollY;
    if (scrollY > window.innerHeight * 1.3) return;
    const offset = scrollY - scene.offsetTop;

    layers.forEach(layer => {
      const depth = parseFloat(layer.dataset.depth) || 0;
      if (depth === 0) return;
      const translate = -(offset * depth * 0.16);
      layer.style.transform = `translate3d(0, ${translate.toFixed(1)}px, 0)`;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initSectionReveals() {
  const sections = document.querySelectorAll('.diorama-reveal');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    sections.forEach(s => s.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  sections.forEach(section => observer.observe(section));
}

/* ==========================================================================
   EVENT BINDINGS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Set minimum date inputs to today
  const todayStr = new Date().toISOString().split('T')[0];
  ['cust-date', 'grazing-date'].forEach(id => {
    const input = document.getElementById(id);
    if (input) input.min = todayStr;
  });

  loadTrayFromStorage();
  updateCategoryCounts();
  renderCatalogue();
  updateTrayUI();
  initDioramaParallax();
  initSectionReveals();

  // Category tab clicks
  document.querySelectorAll('.cat-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.cat-tab').forEach(t => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      state.activeCategory = tab.dataset.category || 'all';
      renderCatalogue();
    });
  });

  // Footer category quick-jumps
  document.querySelectorAll('[data-jump-cat]').forEach(link => {
    link.addEventListener('click', () => {
      const targetCat = link.getAttribute('data-jump-cat');
      const matchingTab = document.querySelector(`.cat-tab[data-category="${targetCat}"]`);
      if (matchingTab) matchingTab.click();
    });
  });

  // Search filter
  const searchInput = document.getElementById('catalogue-search');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      state.searchQuery = e.target.value || '';
      renderCatalogue();
    });
  }

  // Dietary / Lead-time toggle pills
  const egglessBtn = document.getElementById('filter-eggless');
  if (egglessBtn) {
    egglessBtn.addEventListener('click', () => {
      state.onlyEggless = !state.onlyEggless;
      egglessBtn.setAttribute('aria-pressed', String(state.onlyEggless));
      renderCatalogue();
    });
  }

  const expressBtn = document.getElementById('filter-express');
  if (expressBtn) {
    expressBtn.addEventListener('click', () => {
      state.onlyExpress = !state.onlyExpress;
      expressBtn.setAttribute('aria-pressed', String(state.onlyExpress));
      renderCatalogue();
    });
  }

  // Reset filters button
  document.getElementById('reset-filters-btn')?.addEventListener('click', () => {
    state.activeCategory = 'all';
    state.searchQuery = '';
    state.onlyEggless = false;
    state.onlyExpress = false;
    if (searchInput) searchInput.value = '';
    egglessBtn?.setAttribute('aria-pressed', 'false');
    expressBtn?.setAttribute('aria-pressed', 'false');
    document.querySelector('.cat-tab[data-category="all"]')?.click();
    renderCatalogue();
  });

  // Delegated Catalogue Grid Actions
  document.getElementById('catalogue-grid')?.addEventListener('click', e => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const itemId = btn.dataset.itemId;
    if (!itemId) return;

    if (action === 'select-variant') {
      state.selectedVariants[itemId] = btn.dataset.variantId;
      renderCatalogue();
    } else if (action === 'add-tray') {
      addToTray(itemId, state.selectedVariants[itemId], 1);
    } else if (action === 'quick-wa') {
      const item = CATALOGUE_ITEMS.find(i => i.id === itemId);
      if (!item) return;
      const vId = state.selectedVariants[itemId] || item.variants[0].id;
      const variant = item.variants.find(v => v.id === vId) || item.variants[0];
      const msg = [
        `Hello Little MissChef!`,
        `I'd like to enquire about ordering:`,
        `• *${item.title}* — ${variant.label} (${variant.serves}, ${formatINR(variant.price)})`,
        ``,
        `Could you share availability and Mumbai delivery details?`
      ].join('\n');
      openWhatsAppWithText(msg);
    } else if (action === 'open-modal') {
      openDishModal(itemId);
    }
  });

  // Delegated Dish Modal Actions
  document.getElementById('dish-modal-content')?.addEventListener('click', e => {
    const varBtn = e.target.closest('[data-modal-variant]');
    if (varBtn) {
      const itemId = varBtn.dataset.modalItem;
      const varId = varBtn.dataset.modalVariant;
      state.selectedVariants[itemId] = varId;
      openDishModal(itemId);
      renderCatalogue();
      return;
    }

    const addBtn = e.target.closest('[data-modal-add]');
    if (addBtn) {
      const itemId = addBtn.dataset.modalAdd;
      addToTray(itemId, state.selectedVariants[itemId], 1);
      closeDishModal();
      return;
    }

    const waBtn = e.target.closest('[data-modal-quick-wa]');
    if (waBtn) {
      const itemId = waBtn.dataset.modalQuickWa;
      const item = CATALOGUE_ITEMS.find(i => i.id === itemId);
      if (!item) return;
      const variant = item.variants.find(v => v.id === state.selectedVariants[itemId]) || item.variants[0];
      const msg = [
        `Hello Little MissChef!`,
        `I'd like to enquire about ordering:`,
        `• *${item.title}* — ${variant.label} (${variant.serves}, ${formatINR(variant.price)})`,
        ``,
        `Please share live batch availability for Mumbai delivery.`
      ].join('\n');
      openWhatsAppWithText(msg);
    }
  });

  // Tray Open / Close Triggers
  document.getElementById('nav-tray-btn')?.addEventListener('click', openTrayDrawer);
  document.getElementById('bar-open-tray-btn')?.addEventListener('click', openTrayDrawer);
  document.getElementById('ribbon-whatsapp-btn')?.addEventListener('click', openTrayDrawer);
  document.getElementById('close-tray-btn')?.addEventListener('click', closeTrayDrawer);
  document.getElementById('tray-backdrop')?.addEventListener('click', closeTrayDrawer);
  document.getElementById('tray-browse-btn')?.addEventListener('click', closeTrayDrawer);

  document.getElementById('close-modal-btn')?.addEventListener('click', closeDishModal);
  document.getElementById('dish-modal-backdrop')?.addEventListener('click', closeDishModal);

  // Escape key closes modal/drawer
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeDishModal();
      closeTrayDrawer();
    }
  });

  // Tray quantity controls
  document.getElementById('tray-list')?.addEventListener('click', e => {
    const qBtn = e.target.closest('[data-tray-idx]');
    if (!qBtn) return;
    const idx = Number(qBtn.dataset.trayIdx);
    const delta = Number(qBtn.dataset.trayDelta);
    updateTrayQty(idx, delta);
  });

  // Live update WhatsApp message preview when customer types in drawer fields
  ['cust-name', 'cust-mode', 'cust-area', 'cust-date', 'cust-notes'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', refreshWhatsAppPreview);
      el.addEventListener('change', refreshWhatsAppPreview);
    }
  });

  // Copy formatted WhatsApp / Instagram DM text
  document.getElementById('copy-enquiry-btn')?.addEventListener('click', async () => {
    const msg = buildTrayWhatsAppMessage();
    try {
      await navigator.clipboard.writeText(msg);
      showToast('Copied formatted enquiry note to clipboard');
    } catch (_) {
      showToast('Select text in preview box to copy');
    }
  });

  // Submit Tasting Tray form -> Open WhatsApp
  document.getElementById('tray-enquiry-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const nameInput = document.getElementById('cust-name');
    if (nameInput && !nameInput.value.trim()) {
      nameInput.focus();
      showToast('Please enter your name so Chef Aashna knows whom to reply to');
      return;
    }
    openWhatsAppWithText(buildTrayWhatsAppMessage());
  });

  // Direct Custom Bake / Story WhatsApp buttons
  document.getElementById('custom-bake-whatsapp-btn')?.addEventListener('click', () => {
    openWhatsAppWithText(
      `Hello Little MissChef! I am looking for a custom celebration bake / bespoke menu option in Mumbai. Could you help me with options?`
    );
  });

  document.getElementById('story-whatsapp-btn')?.addEventListener('click', () => {
    openTrayDrawer();
  });

  // Bespoke Grazing Table & Gifting Configurator Chips + Submit
  let selectedGrazingFormat = 'On-Site Styled Grazing Table';
  document.querySelectorAll('#grazing-type-chips .choice-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#grazing-type-chips .choice-chip').forEach(c => c.classList.remove('is-selected'));
      chip.classList.add('is-selected');
      selectedGrazingFormat = chip.dataset.value || 'On-Site Styled Grazing Table';
    });
  });

  document.getElementById('grazing-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const guests = document.getElementById('grazing-guests')?.value || '';
    const palate = document.getElementById('grazing-palate')?.value || '';
    const dateVal = document.getElementById('grazing-date')?.value || 'Flexible / To be discussed';
    const area = (document.getElementById('grazing-area')?.value || '').trim() || 'Mumbai';
    const hostName = (document.getElementById('grazing-name')?.value || '').trim();
    const occasion = (document.getElementById('grazing-occasion')?.value || '').trim();

    const brief = [
      `Hello Little MissChef Atelier!`,
      `I would like to enquire about a bespoke grazing / gifting curation:`,
      ``,
      `• *Format:* ${selectedGrazingFormat}`,
      `• *Scale:* ${guests}`,
      `• *Menu Preference:* ${palate}`,
      `• *Event / Delivery Date:* ${dateVal}`,
      `• *Mumbai Locality:* ${area}`,
      hostName ? `• *Host Name:* ${hostName}` : null,
      occasion ? `• *Occasion / Theme:* ${occasion}` : null,
      ``,
      `Please share package recommendations and availability. Thank you!`
    ].filter(Boolean).join('\n');

    openWhatsAppWithText(brief);
  });
});
