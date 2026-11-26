'use strict';

const STORAGE_KEYS = {
  CART: 'genflair_cart_v3',
  USER: 'genflair_current_user_v3',
  ACCOUNTS: 'genflair_accounts_v3',
  WISHLIST: 'genflair_wishlist_v3',
  ORDERS: 'genflair_orders_v3',
  SHIPPING_INFO: 'genflair_shipping_info_v1',
  CATALOG_OVERRIDES: 'genflair_catalog_overrides_v1',
  CUSTOM_PRODUCTS: 'genflair_custom_products_v1',
  SITE_CONFIG: 'genflair_site_config_v1'
};

const UPI_PAYMENT_DETAILS = {
  payeeName: 'Manoj Agarwal',
  upiId: '9777830321@fam',
  qrImage: 'assets/images/upi-qr-manoj.jpg'
};

const OWNER_ACCOUNT = {
  name: 'Mannu (Owner)',
  email: 'mannulifts162@gmail.com',
  password: 'mannulifts12',
  role: 'owner'
};

const DEFAULT_SITE_CONFIG = {
  announcement: 'Drop 04 Hoodies, Track Jackets & Track Pants Live',
  heroTitle: 'Wear Your Flair. Own Every Rep.',
  heroSub:
    'Heavyweight 350gsm oversized hoodies, wind-resistant track jackets, and straight-fit track pants crafted for gym floors and everyday streetwear.',
  freeShippingThreshold: 1999,
  shippingCost: 99,
  mysteryPrice: 499,
  mysteryComparePrice: 1299
};

let FREE_SHIPPING_THRESHOLD = DEFAULT_SITE_CONFIG.freeShippingThreshold;
let STANDARD_SHIPPING_COST = DEFAULT_SITE_CONFIG.shippingCost;

const PRODUCTS = [
  {
    id: 'gf-hoodie-black',
    name: 'GENFLAIR 350GSM Hoodie — Jet Black',
    category: 'hoodies',
    subTags: ['hoodies', 'hoodies-dark', 'outerwear'],
    badge: 'Best Seller',
    badgeClass: 'badge-coral',
    price: 999,
    comparePrice: 1499,
    rating: 4.9,
    reviews: 348,
    fit: 'Premium Oversized Fit · 350 GSM Fleece',
    fabric: '350gsm Heavy Cotton Blend · Soft Inside',
    image: 'assets/images/cloth-hoodie-black.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Jet Black', hex: '#121318' },
      { name: 'Charcoal', hex: '#282b33' }
    ],
    description:
      'Same look, higher standard. Heavy 350gsm cotton-blend fleece with structured double hood, ribbed cuffs & hem, and spacious kangaroo pocket.'
  },
  {
    id: 'gf-jacket-royal',
    name: 'Performance Track Jacket — Royal Blue',
    category: 'jackets',
    subTags: ['jackets', 'jackets-cool', 'compression'],
    badge: 'Biker Approved',
    badgeClass: '',
    price: 699,
    comparePrice: 1599,
    rating: 4.9,
    reviews: 263,
    fit: 'Flexible Fit · Wind Resistant',
    fabric: 'Lightweight Breathable Technical Shell',
    image: 'assets/images/cloth-jacket-royal.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Royal Blue', hex: '#14388c' },
      { name: 'Jet Black', hex: '#121318' }
    ],
    description:
      'For gym, rides, and everyday output. Wind-resistant technical shell with contrast shoulder piping and zippered pockets.'
  },
  {
    id: 'gf-trackpant-navy',
    name: 'GENFLAIR VANTA Track Pant — Deep Navy',
    category: 'trackpants',
    subTags: ['trackpants', 'compression'],
    badge: 'Best Seller',
    badgeClass: 'badge-coral',
    price: 899,
    comparePrice: 1599,
    rating: 4.9,
    reviews: 286,
    fit: 'Regular Straight Fit · 350 GSM Heavy Fabric',
    fabric: '350gsm Cotton Blend · Soft & Warm Inside',
    image: 'assets/images/cloth-trackpant-navy.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Deep Navy', hex: '#1a2744' },
      { name: 'Chalk White', hex: '#f4f5f7' }
    ],
    description:
      'Thick, durable 350gsm track pant featuring elastic drawstring waistband, crisp logo embroidery, deep side pockets, and clean straight-fit hem.'
  },
  {
    id: 'gf-hoodie-white',
    name: 'GENFLAIR 350GSM Hoodie — Chalk White',
    category: 'hoodies',
    subTags: ['hoodies', 'hoodies-light', 'outerwear'],
    badge: 'Trending',
    badgeClass: 'badge-berry',
    price: 999,
    comparePrice: 1499,
    rating: 4.8,
    reviews: 215,
    fit: 'Premium Oversized Fit · 350 GSM Fleece',
    fabric: '350gsm Heavy Cotton Blend',
    image: 'assets/images/cloth-hoodie-white.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Chalk White', hex: '#f4f5f7' },
      { name: 'Olive Moss', hex: '#5f694c' }
    ],
    description:
      'Crisp chalk white heavyweight 350gsm fleece with snug ribbed cuffs, deep kangaroo pocket, and breathable soft interior.'
  },
  {
    id: 'gf-hoodie-navy',
    name: 'GENFLAIR 350GSM Hoodie — Midnight Navy',
    category: 'hoodies',
    subTags: ['hoodies', 'hoodies-dark', 'outerwear'],
    badge: 'New Drop',
    badgeClass: '',
    price: 999,
    comparePrice: 1499,
    rating: 4.9,
    reviews: 224,
    fit: 'Premium Oversized Fit · 350 GSM Fleece',
    fabric: '350gsm Heavy Cotton Blend · Soft Inside',
    image: 'assets/images/cloth-hoodie-navy.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Midnight Navy', hex: '#172544' },
      { name: 'Jet Black', hex: '#121318' }
    ],
    description:
      'Rich midnight navy 350gsm fleece hoodie engineered for cold warm-ups and street layering with crisp chest embroidery.'
  },
  {
    id: 'gf-hoodie-olive',
    name: 'GENFLAIR 350GSM Hoodie — Olive Moss',
    category: 'hoodies',
    subTags: ['hoodies', 'hoodies-light', 'outerwear'],
    badge: 'Staff Pick',
    badgeClass: 'badge-mint',
    price: 999,
    comparePrice: 1499,
    rating: 4.9,
    reviews: 194,
    fit: 'Premium Oversized Fit · 350 GSM Fleece',
    fabric: '350gsm Soft Inside Cotton Blend',
    image: 'assets/images/cloth-hoodie-olive.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Olive Moss', hex: '#5f694c' },
      { name: 'Chalk White', hex: '#f1f2f4' }
    ],
    description:
      'Earthy olive moss 350gsm heavyweight fleece hoodie featuring structured double-layer hood and plush brushed interior.'
  },
  {
    id: 'gf-hoodie-puma-black',
    name: 'GENFLAIR 350GSM Pullover — Pitch Black',
    category: 'hoodies',
    subTags: ['hoodies', 'hoodies-dark', 'compression'],
    badge: 'Top Rated',
    badgeClass: 'badge-violet',
    price: 999,
    comparePrice: 1499,
    rating: 4.9,
    reviews: 279,
    fit: 'Athletic Oversized Cut · 350 GSM',
    fabric: '350gsm Breathable Heavy Fleece',
    image: 'assets/images/cloth-hoodie-puma-black.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Pitch Black', hex: '#121318' },
      { name: 'Midnight Navy', hex: '#172544' }
    ],
    description:
      'Built for gym warm-ups and street wear with dense 350gsm cotton fleece, durable flat seams, and clean chest embroidery.'
  },
  {
    id: 'gf-jacket-charcoal',
    name: 'Performance Track Jacket — Charcoal Grey',
    category: 'jackets',
    subTags: ['jackets', 'jackets-cool', 'compression'],
    badge: 'Hot Drop',
    badgeClass: 'badge-coral',
    price: 699,
    comparePrice: 1599,
    rating: 4.8,
    reviews: 192,
    fit: 'Flexible Fit · Wind Resistant',
    fabric: 'Lightweight Breathable Technical Shell',
    image: 'assets/images/cloth-jacket-charcoal.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Charcoal Grey', hex: '#2e323b' },
      { name: 'Royal Blue', hex: '#14388c' }
    ],
    description:
      'Clean matte charcoal track jacket with zippered hand pockets, ribbed collar, and breathable all-weather stretch construction.'
  },
  {
    id: 'gf-jacket-black',
    name: 'Performance Track Jacket — Jet Black',
    category: 'jackets',
    subTags: ['jackets', 'jackets-dark', 'compression'],
    badge: 'Limited',
    badgeClass: 'badge-violet',
    price: 699,
    comparePrice: 1599,
    rating: 4.9,
    reviews: 184,
    fit: 'Flexible Fit · Wind Resistant',
    fabric: 'Lightweight Wind-Resistant Shell',
    image: 'assets/images/cloth-jacket-black.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Jet Black', hex: '#121318' },
      { name: 'Olive Green', hex: '#3d4732' }
    ],
    description:
      'Sleek full-zip black track jacket built for gym commutes, evening rides, and everyday layering.'
  },
  {
    id: 'gf-jacket-olive',
    name: 'Performance Track Jacket — Olive Green',
    category: 'jackets',
    subTags: ['jackets', 'jackets-dark', 'compression'],
    badge: 'New Color',
    badgeClass: 'badge-mint',
    price: 699,
    comparePrice: 1599,
    rating: 4.8,
    reviews: 158,
    fit: 'Flexible Fit · Wind Resistant',
    fabric: 'Breathable Lightweight Shell',
    image: 'assets/images/cloth-jacket-olive.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Olive Green', hex: '#3d4732' },
      { name: 'Charcoal Grey', hex: '#2e323b' }
    ],
    description:
      'Olive green performance track jacket featuring white shoulder piping, secure zip pockets, and lightweight comfort.'
  },
  {
    id: 'gf-trackpant-white',
    name: 'GENFLAIR ÉLAN Track Pant — Chalk White',
    category: 'trackpants',
    subTags: ['trackpants', 'compression'],
    badge: 'Restocked',
    badgeClass: 'badge-berry',
    price: 899,
    comparePrice: 1599,
    rating: 4.9,
    reviews: 241,
    fit: 'Regular Straight Fit · 350 GSM Heavy Fabric',
    fabric: '350gsm Cotton Blend · Soft & Warm Inside',
    image: 'assets/images/cloth-trackpant-white.jpg',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Chalk White', hex: '#f4f5f7' },
      { name: 'Deep Navy', hex: '#1a2744' }
    ],
    description:
      'Clean chalk white 350gsm straight-fit track pant with contrast black drawstring, thick embroidered emblem, and soft brushed fleece interior.'
  }
];

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function formatMoney(num) {
  return '₹' + Math.round(num).toLocaleString('en-IN');
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getInitials(name) {
  return (name || 'GF')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => (part[0] ? part[0].toUpperCase() : ''))
    .join('');
}

const BASE_PRODUCTS = PRODUCTS.map((p) => ({ ...p }));

const defaultFilterFromBody = document.body.dataset.defaultFilter || 'all';
const urlQuery = new URLSearchParams(window.location.search).get('q') || '';

const state = {
  filter: defaultFilterFromBody,
  search: urlQuery,
  sort: 'featured',
  cart: loadJSON(STORAGE_KEYS.CART, []),
  user: loadJSON(STORAGE_KEYS.USER, null),
  accounts: loadJSON(STORAGE_KEYS.ACCOUNTS, [
    { name: 'Sam Rivera', email: 'sam@genflair.fit', phone: '9876543210', password: 'password123' },
    { name: 'Alex Mercer', email: 'alex@genflair.fit', phone: '9876543211', password: 'password123' }
  ]),
  wishlist: loadJSON(STORAGE_KEYS.WISHLIST, []),
  orders: loadJSON(STORAGE_KEYS.ORDERS, []),
  shippingInfo: loadJSON(STORAGE_KEYS.SHIPPING_INFO, null),
  catalogOverrides: loadJSON(STORAGE_KEYS.CATALOG_OVERRIDES, {}),
  customProducts: loadJSON(STORAGE_KEYS.CUSTOM_PRODUCTS, []),
  siteConfig: { ...DEFAULT_SITE_CONFIG, ...loadJSON(STORAGE_KEYS.SITE_CONFIG, {}) },
  selectedVariants: {}
};

function rebuildCatalogAndConfig() {
  const merged = [...BASE_PRODUCTS.map((p) => ({ ...p })), ...state.customProducts.map((p) => ({ ...p }))];
  merged.forEach((p) => {
    const ov = state.catalogOverrides[p.id];
    if (ov) {
      if (ov.name) p.name = ov.name;
      if (ov.badge !== undefined) p.badge = ov.badge;
      if (ov.price !== undefined) p.price = Number(ov.price);
      if (ov.comparePrice !== undefined) p.comparePrice = Number(ov.comparePrice);
      if (ov.hidden !== undefined) p.hidden = Boolean(ov.hidden);
    }
    if (!state.selectedVariants[p.id]) {
      state.selectedVariants[p.id] = {
        color: p.colors[0].name,
        size: p.sizes.includes('M') ? 'M' : p.sizes[0]
      };
    }
  });
  PRODUCTS.length = 0;
  PRODUCTS.push(...merged);

  FREE_SHIPPING_THRESHOLD = Number(state.siteConfig.freeShippingThreshold) || DEFAULT_SITE_CONFIG.freeShippingThreshold;
  STANDARD_SHIPPING_COST = Number(state.siteConfig.shippingCost) ?? DEFAULT_SITE_CONFIG.shippingCost;
}

function applySiteConfigToDOM() {
  const cfg = state.siteConfig;
  const firstBannerItem = document.querySelector('.announcement-bar .announcement-item');
  if (firstBannerItem && cfg.announcement) {
    firstBannerItem.innerHTML = `<i class="bi bi-lightning-charge-fill"></i> ${cfg.announcement}`;
  }
  const heroTitleEl = document.querySelector('.hero-showcase-content h1');
  if (heroTitleEl && cfg.heroTitle) {
    heroTitleEl.textContent = cfg.heroTitle;
  }
  const heroSubEl = document.querySelector('.hero-showcase-content p');
  if (heroSubEl && cfg.heroSub) {
    heroSubEl.textContent = cfg.heroSub;
  }
  const mysteryPriceEl = document.querySelector('.mystery-price-tag');
  if (mysteryPriceEl) {
    mysteryPriceEl.textContent = formatMoney(Number(cfg.mysteryPrice) || DEFAULT_SITE_CONFIG.mysteryPrice);
  }
  const mysteryCompEl = document.querySelector('.mystery-price-compare');
  if (mysteryCompEl) {
    mysteryCompEl.textContent = formatMoney(Number(cfg.mysteryComparePrice) || DEFAULT_SITE_CONFIG.mysteryComparePrice);
  }
  const mysteryBadge = document.querySelector('.mystery-value-badge');
  if (mysteryBadge) {
    mysteryBadge.innerHTML = `<i class="bi bi-gift-fill"></i> Mystery Box ${formatMoney(
      Number(cfg.mysteryPrice) || DEFAULT_SITE_CONFIG.mysteryPrice
    )}`;
  }
}

rebuildCatalogAndConfig();

// Inject shared Cart Drawer, Auth Modal, Quick View Modal & Toast across all pages
function injectSharedOverlays() {
  if (document.getElementById('cartDrawer')) return;

  const fragment = document.createElement('div');
  fragment.innerHTML = `
    <div class="drawer-backdrop" id="cartBackdrop" hidden></div>
    <aside class="cart-drawer" id="cartDrawer" aria-label="Shopping Bag" aria-hidden="true">
      <div class="cart-drawer-head">
        <div>
          <h3>Your Gym Bag</h3>
          <span class="cart-count-text" id="drawerItemCount">0 items</span>
        </div>
        <button type="button" class="icon-close" id="closeCartBtn" aria-label="Close bag">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>

      <div class="shipping-meter">
        <p id="shippingText">Add <strong>₹1,999</strong> more for FREE Express Shipping</p>
        <div class="meter-track">
          <div class="meter-fill" id="shippingProgress" style="width: 0%"></div>
        </div>
      </div>

      <div class="cart-items" id="cartItemsContainer"></div>

      <div class="cart-drawer-foot" id="cartFooter" hidden>
        <div class="cart-summary-rows">
          <div class="summary-row">
            <span>Subtotal</span>
            <span id="cartSubtotal">₹0</span>
          </div>
          <div class="summary-row">
            <span>Shipping</span>
            <span id="cartShipping">₹99</span>
          </div>
          <div class="summary-row total-row">
            <span>Estimated Total</span>
            <span id="cartTotal">₹0</span>
          </div>
        </div>

        <p class="cart-no-cod-note"><i class="bi bi-shield-x"></i> No COD Available · Prepaid UPI Payment Only</p>
        <button type="button" class="btn-primary btn-full" id="checkoutBtn">
          <i class="bi bi-truck"></i> Shipment Details &amp; UPI Pay
        </button>
      </div>
    </aside>

    <div class="modal-backdrop" id="authModalBackdrop" hidden>
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="authModalTitle">
        <button type="button" class="icon-close modal-close" id="closeAuthModalBtn" aria-label="Close modal">
          <i class="bi bi-x-lg"></i>
        </button>

        <div id="authGuestPanel">
          <div class="modal-brand-tag"><i class="bi bi-award-fill"></i> GENFLAIR Athlete Club</div>
          <h2 id="authModalTitle">Sign In or Join</h2>

          <div class="auth-tabs" role="tablist">
            <button type="button" class="auth-tab active" id="tabSignIn">Sign In</button>
            <button type="button" class="auth-tab" id="tabSignUp">Join Free</button>
          </div>

          <form id="modalSignInForm" class="modal-form" novalidate>
            <div class="field">
              <label for="modalLoginEmail">Email Address</label>
              <input type="email" id="modalLoginEmail" placeholder="sam@genflair.fit" required />
            </div>
            <div class="field">
              <label for="modalLoginPhone">Mobile Number (10 digits)</label>
              <input type="tel" id="modalLoginPhone" placeholder="9876543210" maxlength="14" required />
            </div>
            <div class="field">
              <label for="modalLoginPassword">Password</label>
              <input type="password" id="modalLoginPassword" placeholder="Enter your password" required />
            </div>
            <div class="form-row-between">
              <label class="checkbox-label">
                <input type="checkbox" id="rememberMeCheck" checked />
                <span>Keep me signed in</span>
              </label>
              <button type="button" class="text-link accent-link" id="modalDemoBtn">
                <i class="bi bi-lightning-fill"></i> Fill Demo Athlete
              </button>
            </div>
            <p class="form-error" id="modalSignInError" hidden></p>
            <button type="submit" class="btn-primary btn-full">Sign In</button>
          </form>

          <form id="modalSignUpForm" class="modal-form" hidden novalidate>
            <div class="field">
              <label for="signupName">Full Name</label>
              <input type="text" id="signupName" placeholder="Taylor Brooks" required />
            </div>
            <div class="field">
              <label for="signupEmail">Email Address</label>
              <input type="email" id="signupEmail" placeholder="taylor@example.com" required />
            </div>
            <div class="field">
              <label for="signupPhone">Mobile Number (10 digits)</label>
              <input type="tel" id="signupPhone" placeholder="9876543210" maxlength="14" required />
            </div>
            <div class="field">
              <label for="signupPassword">Password (min 6 chars)</label>
              <input type="password" id="signupPassword" placeholder="Create password" required />
            </div>
            <p class="form-error" id="modalSignUpError" hidden></p>
            <button type="submit" class="btn-primary btn-full">Create Athlete Account</button>
          </form>
        </div>

        <div id="authAccountPanel" hidden>
          <div class="modal-brand-tag" id="modalAccountRoleTag"><i class="bi bi-patch-check-fill"></i> Verified Member</div>
          <div class="account-header">
            <div class="member-initials large" id="modalAccountInitials">SR</div>
            <div>
              <h2 id="modalAccountName" style="margin-bottom: 0;">Sam Rivera</h2>
              <p class="member-email" id="modalAccountEmail">sam@genflair.fit</p>
            </div>
          </div>

          <div class="account-section" id="modalWishlistSection">
            <h3><i class="bi bi-heart-fill" style="color: var(--berry);"></i> Saved Wishlist (<span id="accountWishlistCount">0</span>)</h3>
            <div id="accountWishlistContainer" class="account-list"></div>
          </div>

          <div class="account-section">
            <h3><i class="bi bi-receipt"></i> Recent Orders (<span id="accountOrdersCount">0</span>)</h3>
            <div id="accountOrdersContainer" class="account-list"></div>
          </div>

          <div style="display: flex; gap: 0.65rem; flex-wrap: wrap;">
            <a href="member-club.html" class="btn-accent" id="modalPortalCta" style="flex: 1;"><i class="bi bi-award-fill"></i> Full Member Portal</a>
            <button type="button" class="btn-outline" id="modalSignOutBtn">Sign Out</button>
          </div>
        </div>
      </div>
    </div>

    <div class="modal-backdrop" id="quickViewBackdrop" hidden>
      <div class="modal-dialog quick-view-dialog" role="dialog" aria-modal="true" aria-labelledby="qvTitle">
        <button type="button" class="icon-close modal-close" id="closeQvBtn" aria-label="Close quick view">
          <i class="bi bi-x-lg"></i>
        </button>
        <div class="qv-grid" id="quickViewBody"></div>
      </div>
    </div>

    <div class="modal-backdrop" id="checkoutModalBackdrop" hidden>
      <div class="modal-dialog checkout-dialog" role="dialog" aria-modal="true" aria-labelledby="checkoutModalTitle">
        <button type="button" class="icon-close modal-close" id="closeCheckoutModalBtn" aria-label="Close checkout">
          <i class="bi bi-x-lg"></i>
        </button>

        <div class="modal-brand-tag"><i class="bi bi-truck"></i> GENFLAIR Express Dispatch</div>
        <h2 id="checkoutModalTitle" style="margin-bottom:0.2rem;">Shipment &amp; UPI Payment</h2>

        <div class="checkout-steps">
          <div class="checkout-step-pill active" id="stepPillShipment">1. Shipment Details</div>
          <div class="checkout-step-pill" id="stepPillUpi">2. UPI Payment (No COD)</div>
        </div>

        <div id="checkoutStepShipment">
          <form id="checkoutShipmentForm" class="modal-form" novalidate>
            <div class="owner-form-grid">
              <div class="field">
                <label for="shipFullName">Full Name</label>
                <input type="text" id="shipFullName" placeholder="Recipient full name" required />
              </div>
              <div class="field">
                <label for="shipPhone">Mobile Number (10 digits)</label>
                <input type="tel" id="shipPhone" placeholder="9876543210" maxlength="14" required />
              </div>
            </div>
            <div class="owner-form-grid">
              <div class="field">
                <label for="shipEmail">Email Address</label>
                <input type="email" id="shipEmail" placeholder="you@email.com" required />
              </div>
              <div class="field">
                <label for="shipPincode">PIN Code (6 digits)</label>
                <input type="text" id="shipPincode" placeholder="752055" maxlength="6" required />
              </div>
            </div>
            <div class="field">
              <label for="shipAddressLine">Full House / Flat No. &amp; Street Address</label>
              <input type="text" id="shipAddressLine" placeholder="Plot / House No., Street, Colony" required />
            </div>
            <div class="owner-form-grid">
              <div class="field">
                <label for="shipLandmark">Area / Landmark</label>
                <input type="text" id="shipLandmark" placeholder="Near Main Chowk / Mall" required />
              </div>
              <div class="field">
                <label for="shipCity">City</label>
                <input type="text" id="shipCity" placeholder="Khorda" required />
              </div>
            </div>
            <div class="owner-form-grid">
              <div class="field">
                <label for="shipState">State</label>
                <input type="text" id="shipState" placeholder="Odisha" required />
              </div>
              <div class="field">
                <label for="shipNotes">Delivery Notes (Optional)</label>
                <input type="text" id="shipNotes" placeholder="Call before delivery" />
              </div>
            </div>

            <div class="checkout-no-cod-banner">
              <i class="bi bi-exclamation-octagon-fill"></i>
              <div>
                <strong>No Cash on Delivery (COD) Available:</strong> All GENFLAIR orders are dispatched on prepaid <strong>UPI</strong> payment only.
              </div>
            </div>

            <p class="form-error" id="checkoutShipmentError" hidden></p>
            <button type="submit" class="btn-accent btn-full" id="toUpiPaymentBtn">
              <i class="bi bi-qr-code-scan"></i> Continue to UPI Payment
            </button>
          </form>
        </div>

        <div id="checkoutStepUpi" hidden>
          <div class="checkout-ship-summary">
            <div>
              <strong id="upiSummaryRecipient">Customer</strong>
              <span class="owner-order-meta" id="upiSummaryAddress">Address</span>
            </div>
            <button type="button" class="text-link accent-link" id="backToShipmentBtn">
              <i class="bi bi-pencil"></i> Edit Details
            </button>
          </div>

          <div class="checkout-no-cod-banner">
            <i class="bi bi-shield-lock-fill"></i>
            <div>
              <strong>No COD Available — Pay via UPI:</strong> Send exact order total <strong id="upiPayAmountText">₹0</strong> using the QR code or UPI ID below.
            </div>
          </div>

          <div class="upi-pay-card">
            <div class="upi-qr-box">
              <img src="${UPI_PAYMENT_DETAILS.qrImage}" alt="UPI QR Code for Manoj Agarwal" />
            </div>
            <div class="upi-pay-info">
              <span class="section-kicker" style="margin-bottom:0;"><i class="bi bi-upi"></i> Official Brand UPI</span>
              <div>
                <strong style="font-size:0.95rem;">${UPI_PAYMENT_DETAILS.payeeName}</strong>
                <span class="owner-order-meta">Payable Amount: <strong id="upiPayAmountSmall">₹0</strong></span>
              </div>
              <div class="upi-id-pill">
                <span id="upiPayeeIdDisplay">${UPI_PAYMENT_DETAILS.upiId}</span>
                <button type="button" class="text-link accent-link" id="copyUpiIdBtn" style="font-size:0.78rem;">
                  <i class="bi bi-copy"></i> Copy
                </button>
              </div>
              <a href="upi://pay?pa=${UPI_PAYMENT_DETAILS.upiId}&pn=Manoj%20Agarwal&cu=INR" class="btn-outline" id="openUpiAppLink" style="text-align:center; padding:0.48rem 0.8rem; font-size:0.8rem;">
                <i class="bi bi-phone-fill"></i> Open UPI App to Pay
              </a>
            </div>
          </div>

          <form id="checkoutUpiForm" class="modal-form" novalidate>
            <div class="owner-form-grid">
              <div class="field">
                <label for="customerUpiIdInput">Your UPI ID (From which you paid)</label>
                <input type="text" id="customerUpiIdInput" placeholder="yourname@okaxis" required />
              </div>
              <div class="field">
                <label for="upiUtrInput">UPI Transaction / UTR ID</label>
                <input type="text" id="upiUtrInput" placeholder="12-digit UTR / Ref No." required />
              </div>
            </div>
            <p class="form-error" id="checkoutUpiError" hidden></p>
            <button type="submit" class="btn-accent btn-full" id="confirmUpiOrderBtn">
              <i class="bi bi-check2-circle"></i> Confirm UPI Payment &amp; Place Order
            </button>
          </form>
        </div>

        <div id="checkoutStepConfirmed" hidden>
          <div class="checkout-ship-summary" style="border-color: var(--volt);">
            <div>
              <span class="pill-tag mint" style="margin-bottom:0.45rem;"><i class="bi bi-check-circle-fill"></i> Order Confirmed</span>
              <h3 id="confirmedOrderTitle" style="margin:0 0 0.25rem;">Order #GF-000000</h3>
              <span class="owner-order-meta" id="confirmedOrderMeta">Shipment details recorded.</span>
            </div>
          </div>

          <div class="checkout-no-cod-banner" style="background:rgba(250, 204, 21, 0.1); border-color:rgba(250, 204, 21, 0.45); margin-bottom:1rem;">
            <i class="bi bi-envelope-check-fill" style="color:var(--volt);"></i>
            <div>
              <strong>Owner Notification (<span id="confirmedMailTarget">mannulifts162@gmail.com</span>):</strong>
              <span id="confirmedMailStatusText">Preparing order email notification...</span>
            </div>
          </div>

          <div style="display:flex; gap:0.65rem; flex-wrap:wrap;">
            <a href="member-club.html?tab=orders" class="btn-accent" style="flex:1;"><i class="bi bi-box-seam-fill"></i> Track in Your Orders</a>
            <a href="mailto:mannulifts162@gmail.com" class="btn-outline" id="ownerMailtoFallbackLink" hidden><i class="bi bi-envelope-fill"></i> Open Mail App</a>
            <button type="button" class="btn-ghost" id="closeConfirmedOrderBtn">Close</button>
          </div>
        </div>
      </div>
    </div>

    <div class="toast" id="toast" role="status" aria-live="polite" hidden>
      <i class="bi bi-check-circle-fill" style="color: var(--volt);"></i>
      <span id="toastText"></span>
    </div>
  `;

  while (fragment.firstElementChild) {
    document.body.appendChild(fragment.firstElementChild);
  }
}

// Toast helper
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  if (!toast || !toastText) return;
  toastText.textContent = message;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2900);
}

// Filtering & Rendering
function getFilteredProducts() {
  const q = state.search.trim().toLowerCase();
  let list = PRODUCTS.filter((item) => {
    if (item.hidden) return false;
    const matchesFilter =
      state.filter === 'all' ||
      item.category === state.filter ||
      (Array.isArray(item.subTags) && item.subTags.includes(state.filter));

    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.fabric.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.colors.some((c) => c.name.toLowerCase().includes(q));

    return matchesFilter && matchesSearch;
  });

  if (state.sort === 'price-asc') {
    list = [...list].sort((a, b) => a.price - b.price);
  } else if (state.sort === 'price-desc') {
    list = [...list].sort((a, b) => b.price - a.price);
  } else if (state.sort === 'rating') {
    list = [...list].sort((a, b) => b.rating - a.rating);
  }
  return list;
}

function renderProducts() {
  const grid = document.getElementById('productGrid');
  if (!grid) return;

  const filterBar = document.getElementById('activeFilterBar');
  const filterText = document.getElementById('filterResultText');
  const items = getFilteredProducts();
  const isHome = document.body.dataset.page === 'home';
  const displayItems = isHome ? items.slice(0, 4) : items;

  const isFiltered = state.filter !== defaultFilterFromBody || state.search.trim() !== '';
  if (filterBar && filterText) {
    filterBar.hidden = !isFiltered;
    if (isFiltered) {
      filterText.textContent = `Showing ${displayItems.length} item${displayItems.length === 1 ? '' : 's'}${
        state.search ? ` matching "${state.search.trim()}"` : ''
      }`;
    }
  }

  if (displayItems.length === 0) {
    grid.innerHTML = `
      <div class="empty-cart" style="grid-column: 1 / -1;">
        <i class="bi bi-search"></i>
        <h4>No items matched your filter</h4>
        <p>Try clearing your search or picking another filter tab.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = displayItems
    .map((p) => {
      const sel = state.selectedVariants[p.id];
      const isSaved = state.wishlist.includes(p.id);
      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-media">
            <img src="${p.image}" alt="${p.name}" loading="lazy" />
            <span class="product-badge ${p.badgeClass || ''}">${p.badge}</span>
            <button
              type="button"
              class="wishlist-btn ${isSaved ? 'saved' : ''}"
              data-action="wishlist"
              data-id="${p.id}"
              aria-label="${isSaved ? 'Remove from wishlist' : 'Save to wishlist'}"
            >
              <i class="bi ${isSaved ? 'bi-heart-fill' : 'bi-heart'}"></i>
            </button>
            <button type="button" class="quick-view-trigger" data-action="quick-view" data-id="${p.id}">
              <i class="bi bi-eye"></i> Quick View &amp; Specs
            </button>
          </div>

          <div class="product-body">
            <div class="product-top-row">
              <span class="product-category">${p.category}</span>
              <span class="product-rating"><i class="bi bi-star-fill"></i> ${p.rating} (${p.reviews})</span>
            </div>

            <h3 class="product-title">${p.name}</h3>
            <span class="product-fit">${p.fit}</span>

            <div class="product-price-row">
              <div class="price-stack">
                <span class="product-price">${formatMoney(p.price)}</span>
                ${p.comparePrice ? `<span class="product-compare-price">${formatMoney(p.comparePrice)}</span>` : ''}
              </div>
              <div class="swatch-row" role="group" aria-label="Color options">
                ${p.colors
                  .map(
                    (c) => `
                  <button
                    type="button"
                    class="swatch-btn ${sel.color === c.name ? 'active' : ''}"
                    style="background-color: ${c.hex};"
                    title="${c.name}"
                    data-action="select-color"
                    data-id="${p.id}"
                    data-color="${c.name}"
                  ></button>
                `
                  )
                  .join('')}
              </div>
            </div>

            <div class="size-row" role="group" aria-label="Size options">
              ${p.sizes
                .map(
                  (size) => `
                <button
                  type="button"
                  class="size-pill ${sel.size === size ? 'active' : ''}"
                  data-action="select-size"
                  data-id="${p.id}"
                  data-size="${size}"
                >
                  ${size}
                </button>
              `
                )
                .join('')}
            </div>

            <button type="button" class="add-cart-btn" data-action="add-to-cart" data-id="${p.id}">
              <i class="bi bi-bag-plus-fill"></i> Add to Bag — ${sel.size}
            </button>
          </div>
        </article>
      `;
    })
    .join('');
}

function setFilter(filterName) {
  state.filter = filterName;
  document.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.filter === filterName);
  });
  renderProducts();
}

// Cart Management
function addToCart(productId, sizeOverride, colorOverride) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const sel = state.selectedVariants[productId];
  const size = sizeOverride || sel.size;
  const color = colorOverride || sel.color;

  const existing = state.cart.find(
    (entry) => entry.id === productId && entry.size === size && entry.color === color
  );

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      color,
      qty: 1
    });
  }

  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();
  openCartDrawer();
  showToast(`Added ${product.name} (${size}) to bag`);
}

function updateCartQty(index, delta) {
  const item = state.cart[index];
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function removeCartItem(index) {
  state.cart.splice(index, 1);
  saveJSON(STORAGE_KEYS.CART, state.cart);
  renderCart();
}

function renderCart() {
  const badge = document.getElementById('cartBadge');
  const countText = document.getElementById('drawerItemCount');
  const container = document.getElementById('cartItemsContainer');
  const footer = document.getElementById('cartFooter');
  const shippingText = document.getElementById('shippingText');
  const shippingProgress = document.getElementById('shippingProgress');
  if (!badge || !container) return;

  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  badge.textContent = String(totalItems);
  countText.textContent = `${totalItems} item${totalItems === 1 ? '' : 's'}`;

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  shippingProgress.style.width = `${pct}%`;
  shippingText.innerHTML =
    remaining === 0 && subtotal > 0
      ? `<i class="bi bi-check-circle-fill" style="color: var(--mint-dark);"></i> <strong>Unlocked!</strong> You qualify for FREE Express Shipping`
      : `Add <strong>${formatMoney(remaining)}</strong> more for FREE Express Shipping`;

  if (state.cart.length === 0) {
    footer.hidden = true;
    container.innerHTML = `
      <div class="empty-cart">
        <i class="bi bi-bag"></i>
        <h4>Your Gym Bag is Empty</h4>
        <p>Pick your fit from the collection to gear up.</p>
      </div>
    `;
    return;
  }

  footer.hidden = false;
  container.innerHTML = state.cart
    .map(
      (item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <div class="cart-item-top">
            <strong>${item.name}</strong>
            <button type="button" class="cart-remove-btn" data-cart-remove="${idx}" aria-label="Remove item">
              <i class="bi bi-trash3"></i>
            </button>
          </div>
          <span class="cart-item-meta">${item.color} · Size ${item.size}</span>
          <div class="cart-item-bottom">
            <div class="qty-stepper">
              <button type="button" data-cart-dec="${idx}" aria-label="Decrease quantity"><i class="bi bi-dash"></i></button>
              <span>${item.qty}</span>
              <button type="button" data-cart-inc="${idx}" aria-label="Increase quantity"><i class="bi bi-plus"></i></button>
            </div>
            <strong>${formatMoney(item.price * item.qty)}</strong>
          </div>
        </div>
      </div>
    `
    )
    .join('');

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
  const total = subtotal + shipping;

  document.getElementById('cartSubtotal').textContent = formatMoney(subtotal);
  document.getElementById('cartShipping').textContent = shipping === 0 ? 'FREE' : formatMoney(shipping);
  document.getElementById('cartTotal').textContent = formatMoney(total);
}

function openCartDrawer() {
  document.getElementById('cartBackdrop').hidden = false;
  const drawer = document.getElementById('cartDrawer');
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
}

function closeCartDrawer() {
  document.getElementById('cartBackdrop').hidden = true;
  const drawer = document.getElementById('cartDrawer');
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
}

// Auth & Account Sync
function normalizePhoneNumber(raw) {
  let digits = String(raw || '').replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  if (!/^[6-9]\d{9}$/.test(digits) || /^(\d)\1{9}$/.test(digits)) {
    return null;
  }
  return digits;
}

function signInUser(email, password, phone) {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPhone = normalizePhoneNumber(phone);
  if (!cleanEmail || !password) {
    return { ok: false, error: 'Please enter both email and password.' };
  }
  if (!cleanPhone) {
    return { ok: false, error: 'Please enter a valid 10-digit mobile number (e.g. 9876543210).' };
  }

  const account = state.accounts.find((acc) => acc.email.toLowerCase() === cleanEmail);
  if (!account) {
    return {
      ok: false,
      error: 'No account found for this email. Click "Create New Account" or "Quick Demo Login".'
    };
  }
  if (account.password !== password) {
    return { ok: false, error: 'Incorrect password. Try Quick Demo Login or check credentials.' };
  }

  account.phone = cleanPhone;
  saveJSON(STORAGE_KEYS.ACCOUNTS, state.accounts);

  state.user = { name: account.name, email: account.email, phone: cleanPhone };
  saveJSON(STORAGE_KEYS.USER, state.user);
  renderAuthUI();
  renderCart();
  return { ok: true };
}

function registerUser(name, email, password, phone) {
  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  const cleanPhone = normalizePhoneNumber(phone);

  if (cleanName.length < 2) {
    return { ok: false, error: 'Please enter your full name.' };
  }
  if (!cleanEmail.includes('@')) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (!cleanPhone) {
    return { ok: false, error: 'Please enter a valid 10-digit mobile number.' };
  }
  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' };
  }
  if (state.accounts.some((acc) => acc.email.toLowerCase() === cleanEmail)) {
    return { ok: false, error: 'An account with this email already exists.' };
  }

  const newAcc = { name: cleanName, email: cleanEmail, phone: cleanPhone, password };
  state.accounts.push(newAcc);
  saveJSON(STORAGE_KEYS.ACCOUNTS, state.accounts);

  state.user = { name: cleanName, email: cleanEmail, phone: cleanPhone };
  saveJSON(STORAGE_KEYS.USER, state.user);
  renderAuthUI();
  renderCart();
  return { ok: true };
}

function signInOwner(email, password) {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !password) {
    return { ok: false, error: 'Please enter the owner email and password.' };
  }
  if (cleanEmail !== OWNER_ACCOUNT.email.toLowerCase() || password !== OWNER_ACCOUNT.password) {
    return { ok: false, error: 'Invalid brand owner credentials.' };
  }
  state.user = { name: OWNER_ACCOUNT.name, email: OWNER_ACCOUNT.email, role: 'owner' };
  saveJSON(STORAGE_KEYS.USER, state.user);
  renderAuthUI();
  renderCart();
  return { ok: true };
}

function signOutUser() {
  state.user = null;
  saveJSON(STORAGE_KEYS.USER, null);
  renderAuthUI();
  showToast('Signed out of GENFLAIR');
}

function renderWishlistRows(container) {
  if (!container) return;
  if (state.wishlist.length === 0) {
    container.innerHTML = `<div class="account-row"><span>No saved items yet. Tap the heart icon on any item.</span></div>`;
    return;
  }
  container.innerHTML = state.wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean)
    .map(
      (p) => `
      <div class="account-row">
        <span>${p.name}</span>
        <div style="display:flex; align-items:center; gap:0.65rem;">
          <strong>${formatMoney(p.price)}</strong>
          <button type="button" class="text-link accent-link" data-wish-add="${p.id}">
            <i class="bi bi-bag-plus"></i> Add
          </button>
        </div>
      </div>
    `
    )
    .join('');
}

function renderOrderRows(container) {
  if (!container) return;
  if (state.orders.length === 0) {
    container.innerHTML = `<div class="account-row"><span>No orders placed yet.</span></div>`;
    return;
  }
  container.innerHTML = state.orders
    .slice(0, 5)
    .map(
      (ord) => `
      <div class="account-row">
        <div>
          <span>#${escapeHtml(ord.id)} · ${ord.items} item(s) · ${escapeHtml(ord.date)} · <em>${escapeHtml(ord.status || 'Pending')}</em></span>
          ${ord.utr ? `<span class="owner-order-address">UPI Prepaid (UTR: ${escapeHtml(ord.utr)})</span>` : ''}
        </div>
        <strong>${formatMoney(ord.total)}</strong>
      </div>
    `
    )
    .join('');
}

function getCustomerVisibleOrders(searchQuery = '') {
  const cleanQ = String(searchQuery || '').trim().toLowerCase().replace(/^#/, '');
  if (!state.user) return [];
  const userEmail = (state.user.email || '').toLowerCase();
  const userPhone = normalizePhoneNumber(state.user.phone || '');

  let orders = state.orders.filter((ord) => {
    const accMatch = ord.accountEmail && ord.accountEmail.toLowerCase() === userEmail;
    const emailMatch = ord.email && ord.email.toLowerCase() === userEmail;
    const phoneMatch = userPhone && ord.phone && normalizePhoneNumber(ord.phone) === userPhone;
    const legacyOwn = !ord.accountEmail && !ord.email;
    return accMatch || emailMatch || phoneMatch || legacyOwn;
  });

  if (cleanQ) {
    const byId = state.orders.filter((ord) => String(ord.id || '').toLowerCase().includes(cleanQ));
    orders = byId;
  }
  return orders;
}

function renderCustomerOrderCards(container, searchQuery = '') {
  if (!container) return;
  const orders = getCustomerVisibleOrders(searchQuery);
  if (orders.length === 0) {
    container.innerHTML = `<div class="account-row"><span>${
      searchQuery ? 'No matching order ID found.' : 'No orders placed yet. Your orders and tracking status will appear here.'
    }</span></div>`;
    return;
  }

  const steps = ['Pending', 'Packed', 'Shipped', 'Delivered'];
  const labels = {
    Pending: 'Order Placed',
    Packed: 'Packed',
    Shipped: 'Shipped',
    Delivered: 'Delivered'
  };

  container.innerHTML = orders
    .map((ord) => {
      const status = ord.status || 'Pending';
      const isCancelled = status === 'Cancelled';
      const activeIdx = steps.indexOf(status);
      const badgeClass = isCancelled ? 'cancelled' : status === 'Delivered' ? 'delivered' : '';

      const stepperHtml = isCancelled
        ? `<div class="checkout-no-cod-banner" style="padding:0.5rem 0.7rem;"><i class="bi bi-x-circle-fill"></i><span>This order was cancelled. Contact 9777830321 for support.</span></div>`
        : `<div class="track-stepper">
            ${steps
              .map((st, idx) => {
                const cls = idx < activeIdx ? 'done' : idx === activeIdx ? 'current' : '';
                return `<div class="track-step ${cls}">${labels[st]}</div>`;
              })
              .join('')}
          </div>`;

      return `
      <div class="order-track-card">
        <div class="order-track-head">
          <div>
            <strong>#${escapeHtml(ord.id)}</strong> · <span style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(ord.date)}</span>
            <span class="owner-order-meta">${ord.items} item(s) · ${formatMoney(ord.total)}</span>
          </div>
          <span class="track-status-badge ${badgeClass}">${escapeHtml(status)}</span>
        </div>
        ${stepperHtml}
        ${ord.itemSummary ? `<span class="owner-order-address"><i class="bi bi-bag-check"></i> ${escapeHtml(ord.itemSummary)}</span>` : ''}
        ${ord.address ? `<span class="owner-order-address"><i class="bi bi-geo-alt-fill"></i> ${escapeHtml(ord.address)}${ord.phone ? ` · ${escapeHtml(ord.phone)}` : ''}</span>` : ''}
        ${ord.utr ? `<span class="owner-order-address" style="color:var(--volt);"><i class="bi bi-qr-code"></i> UPI Prepaid · UTR: ${escapeHtml(ord.utr)}</span>` : ''}
      </div>`;
    })
    .join('');
}

function renderOwnerStudio() {
  const ordersContainer = document.getElementById('ownerOrdersContainer');
  if (ordersContainer) {
    if (state.orders.length === 0) {
      ordersContainer.innerHTML = `<div class="account-row"><span>No orders in collection yet. Place a test order or click Add Manual Order.</span></div>`;
    } else {
      const statuses = ['Pending', 'Packed', 'Shipped', 'Delivered', 'Cancelled'];
      ordersContainer.innerHTML = state.orders
        .map((ord) => {
          const curStatus = ord.status || 'Pending';
          const contactParts = [ord.customer || 'Customer', ord.phone, ord.email].filter(Boolean).map(escapeHtml).join(' · ');
          const payParts = [ord.paymentMethod || 'UPI Prepaid', ord.customerUpiId ? `Customer UPI: ${ord.customerUpiId}` : '', ord.utr ? `UTR: ${ord.utr}` : '']
            .filter(Boolean)
            .map(escapeHtml)
            .join(' · ');
          return `
          <div class="owner-order-row" data-order-row="${escapeHtml(ord.id)}">
            <div style="flex:1 1 280px; min-width:0;">
              <strong>#${escapeHtml(ord.id)}</strong> · <span style="font-size:0.78rem; color:var(--text-muted);">${escapeHtml(ord.date)}</span>
              <span class="owner-order-meta">${contactParts}</span>
              ${ord.address ? `<span class="owner-order-address"><i class="bi bi-geo-alt-fill"></i> ${escapeHtml(ord.address)}${ord.notes ? ` · Note: ${escapeHtml(ord.notes)}` : ''}</span>` : ''}
              ${ord.itemSummary ? `<span class="owner-order-address"><i class="bi bi-bag-check"></i> ${escapeHtml(ord.itemSummary)}</span>` : ''}
              ${payParts ? `<span class="owner-order-address" style="color:var(--volt);"><i class="bi bi-qr-code"></i> ${payParts}</span>` : ''}
            </div>
            <div class="owner-order-controls">
              <input type="number" class="owner-price-input" style="width:66px;" min="1" title="Items" data-order-items="${escapeHtml(ord.id)}" value="${Number(ord.items) || 1}" />
              <input type="number" class="owner-price-input" style="width:94px;" min="0" title="Total (₹)" data-order-total="${escapeHtml(ord.id)}" value="${Number(ord.total) || 0}" />
              <select class="owner-select" data-order-status="${escapeHtml(ord.id)}">
                ${statuses.map((st) => `<option value="${st}" ${curStatus === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select>
              <button type="button" class="btn-outline" style="padding:0.38rem 0.65rem; font-size:0.76rem;" data-order-save="${escapeHtml(ord.id)}">Save</button>
              <button type="button" class="btn-ghost" style="padding:0.38rem 0.55rem; font-size:0.76rem; color:#dc2626;" data-order-del="${escapeHtml(ord.id)}" title="Delete Order">
                <i class="bi bi-trash3"></i>
              </button>
            </div>
          </div>`;
        })
        .join('');
    }
  }

  const ownerPaneOrders = document.getElementById('ownerPaneOrders');
  if (ownerPaneOrders) {
    let custSection = document.getElementById('ownerCustomersSection');
    if (!custSection) {
      custSection = document.createElement('div');
      custSection.id = 'ownerCustomersSection';
      custSection.style.marginTop = '1.25rem';
      custSection.style.paddingTop = '1rem';
      custSection.style.borderTop = '1px solid var(--border-ink)';
      custSection.innerHTML = `
        <h3 style="margin:0 0 0.7rem; font-size:0.86rem; color:var(--volt);"><i class="bi bi-people-fill"></i> Customer Shipment &amp; Account Details</h3>
        <div id="ownerCustomersList" class="account-list"></div>
      `;
      ownerPaneOrders.appendChild(custSection);
    }
    const custListEl = document.getElementById('ownerCustomersList');
    if (custListEl) {
      const directory = new Map();
      state.accounts.forEach((acc) => {
        const key = acc.email.toLowerCase();
        directory.set(key, {
          name: acc.name,
          email: acc.email,
          phone: '',
          address: '',
          orders: 0,
          spent: 0,
          lastUpi: ''
        });
      });
      state.orders.forEach((ord) => {
        const key = (ord.email || ord.customer || ord.id).toLowerCase();
        const prev = directory.get(key) || {
          name: ord.customer || 'Customer',
          email: ord.email || '—',
          phone: '',
          address: '',
          orders: 0,
          spent: 0,
          lastUpi: ''
        };
        prev.name = ord.customer || prev.name;
        if (ord.phone) prev.phone = ord.phone;
        if (ord.address) prev.address = ord.address;
        if (ord.customerUpiId) prev.lastUpi = ord.customerUpiId;
        prev.orders += 1;
        prev.spent += Number(ord.total) || 0;
        directory.set(key, prev);
      });
      const rows = Array.from(directory.values());
      custListEl.innerHTML =
        rows.length === 0
          ? `<div class="account-row"><span>No customer records yet.</span></div>`
          : rows
              .map(
                (c) => `
          <div class="owner-order-row">
            <div style="flex:1 1 260px;">
              <strong>${escapeHtml(c.name)}</strong>
              <span class="owner-order-meta">${escapeHtml(c.email)}${c.phone ? ` · <i class="bi bi-telephone"></i> ${escapeHtml(c.phone)}` : ''}</span>
              ${c.address ? `<span class="owner-order-address"><i class="bi bi-geo-alt-fill"></i> ${escapeHtml(c.address)}</span>` : '<span class="owner-order-address">No shipment address submitted yet</span>'}
              ${c.lastUpi ? `<span class="owner-order-address" style="color:var(--volt);">UPI ID: ${escapeHtml(c.lastUpi)}</span>` : ''}
            </div>
            <div style="text-align:right; font-size:0.8rem;">
              <strong>${formatMoney(c.spent)}</strong>
              <span class="owner-order-meta">${c.orders} order(s)</span>
            </div>
          </div>`
              )
              .join('');
    }
  }

  const priceListContainer = document.getElementById('ownerPriceListContainer');
  if (priceListContainer) {
    const customIds = new Set(state.customProducts.map((p) => p.id));
    priceListContainer.innerHTML = PRODUCTS.map((p) => {
      const isCustom = customIds.has(p.id);
      return `
      <div class="owner-price-row ${p.hidden ? 'is-hidden-prod' : ''}" data-prod-row="${escapeHtml(p.id)}">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" />
        <div class="owner-prod-fields">
          <input type="text" class="owner-price-input owner-name-input" data-prod-name="${escapeHtml(p.id)}" value="${escapeHtml(p.name)}" title="Product Name" />
          <div class="owner-prod-meta-row">
            <input type="text" class="owner-price-input" style="width:110px;" data-prod-badge="${escapeHtml(p.id)}" value="${escapeHtml(p.badge || '')}" placeholder="Badge" title="Badge" />
            <input type="number" class="owner-price-input" style="width:86px;" min="1" data-prod-price="${escapeHtml(p.id)}" value="${Number(p.price)}" title="Price (₹)" />
            <input type="number" class="owner-price-input" style="width:86px;" min="0" data-prod-compare="${escapeHtml(p.id)}" value="${Number(p.comparePrice || 0)}" title="Cut Price (₹)" />
          </div>
        </div>
        <div class="owner-prod-actions">
          <button type="button" class="btn-outline" style="padding:0.38rem 0.65rem; font-size:0.76rem;" data-prod-toggle="${escapeHtml(p.id)}">
            ${p.hidden ? 'Show' : 'Hide'}
          </button>
          <button type="button" class="btn-accent" style="padding:0.38rem 0.7rem; font-size:0.76rem;" data-prod-save="${escapeHtml(p.id)}">Save</button>
          ${
            isCustom
              ? `<button type="button" class="btn-ghost" style="padding:0.38rem 0.5rem; font-size:0.76rem; color:#dc2626;" data-prod-del="${escapeHtml(p.id)}" title="Remove Custom Product"><i class="bi bi-trash3"></i></button>`
              : ''
          }
        </div>
      </div>`;
    }).join('');
  }

  const cfg = state.siteConfig;
  const setVal = (id, v) => {
    const el = document.getElementById(id);
    if (el) el.value = v ?? '';
  };
  setVal('cfgBannerText', cfg.announcement);
  setVal('cfgHeroTitle', cfg.heroTitle);
  setVal('cfgHeroSub', cfg.heroSub);
  setVal('cfgFreeShip', cfg.freeShippingThreshold);
  setVal('cfgShipCost', cfg.shippingCost);
  setVal('cfgMysteryPrice', cfg.mysteryPrice);
  setVal('cfgMysteryCompare', cfg.mysteryComparePrice);
}

function renderAuthUI() {
  const headerBtn = document.getElementById('headerLoginBtn');
  const headerAvatar = document.getElementById('headerAvatar');
  const headerLabel = document.getElementById('headerLoginLabel');

  const clubMainGrid = document.getElementById('clubMainGrid');
  const clubTiersCard = document.getElementById('clubTiersCard');
  const clubGuest = document.getElementById('homeLoginGuestView');
  const clubMember = document.getElementById('homeLoginMemberView');
  const clubCustomerSections = document.getElementById('clubCustomerSections');
  const clubOwnerStudio = document.getElementById('clubOwnerStudio');

  const modalGuest = document.getElementById('authGuestPanel');
  const modalAccount = document.getElementById('authAccountPanel');

  const isOwnerPage = document.body.dataset.page === 'owner-login';
  const isClubPage = document.body.dataset.page === 'member-club';
  const isOwner = Boolean(state.user && state.user.role === 'owner');
  const ownerCustomerNote = document.getElementById('ownerCustomerSwitchNote');

  if (state.user) {
    const initials = getInitials(state.user.name);
    const firstName = state.user.name.split(' ')[0];
    const totalRevenue = state.orders.reduce((sum, ord) => sum + (Number(ord.total) || 0), 0);
    const activeProductsCount = PRODUCTS.filter((p) => !p.hidden).length;

    if (headerBtn) headerBtn.classList.add('signed-in');
    if (headerAvatar) headerAvatar.textContent = initials;
    if (headerLabel) headerLabel.textContent = isOwner ? 'Owner' : firstName;

    if (clubGuest && clubMember) {
      if ((isOwnerPage && !isOwner) || (isClubPage && isOwner)) {
        if (clubMainGrid) clubMainGrid.classList.remove('owner-wide');
        if (clubTiersCard) clubTiersCard.hidden = false;
        clubGuest.hidden = false;
        clubMember.hidden = true;
        if (ownerCustomerNote) ownerCustomerNote.hidden = !isOwnerPage;
      } else {
        if (ownerCustomerNote) ownerCustomerNote.hidden = true;
        clubGuest.hidden = true;
        clubMember.hidden = false;
        document.getElementById('homeMemberInitials').textContent = initials;
        document.getElementById('homeMemberName').textContent = state.user.name;
        document.getElementById('homeMemberEmail').textContent = state.user.phone
          ? `${state.user.email} · ${state.user.phone}`
          : state.user.email;
        const customerOrderCount = isOwner ? state.orders.length : getCustomerVisibleOrders().length;
        document.getElementById('homeOrderCount').textContent = String(customerOrderCount);

        const roleBadge = document.getElementById('clubRoleBadge');
        const statOneVal = document.getElementById('clubStatOneVal');
        const statOneLbl = document.getElementById('clubStatOneLbl');
        const statThreeVal = document.getElementById('homeSavedCount');
        const statThreeLbl = document.getElementById('clubStatThreeLbl');

        if (isOwner) {
          if (clubMainGrid) clubMainGrid.classList.add('owner-wide');
          if (clubTiersCard) clubTiersCard.hidden = true;
          if (clubCustomerSections) clubCustomerSections.hidden = true;
          if (clubOwnerStudio) clubOwnerStudio.hidden = false;
          if (roleBadge) roleBadge.innerHTML = `<i class="bi bi-shield-lock-fill"></i> Brand Owner`;
          if (statOneVal) statOneVal.textContent = formatMoney(totalRevenue);
          if (statOneLbl) statOneLbl.textContent = 'Total Revenue';
          if (statThreeVal) statThreeVal.textContent = String(activeProductsCount);
          if (statThreeLbl) statThreeLbl.textContent = 'Active Products';
          renderOwnerStudio();
        } else {
          if (clubMainGrid) clubMainGrid.classList.remove('owner-wide');
          if (clubTiersCard) clubTiersCard.hidden = false;
          if (clubCustomerSections) clubCustomerSections.hidden = false;
          if (clubOwnerStudio) clubOwnerStudio.hidden = true;
          if (roleBadge) roleBadge.innerHTML = `<i class="bi bi-patch-check-fill"></i> Active Pro Member`;
          if (statOneVal) statOneVal.textContent = 'PRO';
          if (statOneLbl) statOneLbl.textContent = 'Active Club Tier';
          if (statThreeVal) statThreeVal.textContent = String(state.wishlist.length);
          if (statThreeLbl) statThreeLbl.textContent = 'Saved Items';
          renderWishlistRows(document.getElementById('clubWishlistContainer'));
          const trackQ = document.getElementById('customerOrderTrackInput')?.value || '';
          renderCustomerOrderCards(document.getElementById('clubOrdersContainer'), trackQ);
        }
      }
    }

    if (modalGuest && modalAccount) {
      modalGuest.hidden = true;
      modalAccount.hidden = false;
      document.getElementById('modalAccountInitials').textContent = initials;
      document.getElementById('modalAccountName').textContent = state.user.name;
      document.getElementById('modalAccountEmail').textContent = state.user.phone
        ? `${state.user.email} · ${state.user.phone}`
        : state.user.email;
      document.getElementById('accountOrdersCount').textContent = String(
        isOwner ? state.orders.length : getCustomerVisibleOrders().length
      );

      const modalRoleTag = document.getElementById('modalAccountRoleTag');
      const modalWishSec = document.getElementById('modalWishlistSection');
      const modalPortalCta = document.getElementById('modalPortalCta');

      if (isOwner) {
        if (modalRoleTag) modalRoleTag.innerHTML = `<i class="bi bi-shield-lock-fill"></i> Brand Owner Access`;
        if (modalWishSec) modalWishSec.hidden = true;
        if (modalPortalCta) {
          modalPortalCta.href = 'owner-login.html';
          modalPortalCta.innerHTML = `<i class="bi bi-sliders"></i> Open Owner Studio`;
        }
      } else {
        if (modalRoleTag) modalRoleTag.innerHTML = `<i class="bi bi-patch-check-fill"></i> Verified Member`;
        if (modalWishSec) modalWishSec.hidden = false;
        if (modalPortalCta) {
          modalPortalCta.href = 'member-club.html?tab=orders';
          modalPortalCta.innerHTML = `<i class="bi bi-box-seam-fill"></i> Your Orders &amp; Portal`;
        }
        document.getElementById('accountWishlistCount').textContent = String(state.wishlist.length);
        renderWishlistRows(document.getElementById('accountWishlistContainer'));
      }
      renderOrderRows(document.getElementById('accountOrdersContainer'));
    }
  } else {
    if (ownerCustomerNote) ownerCustomerNote.hidden = true;
    if (clubMainGrid) clubMainGrid.classList.remove('owner-wide');
    if (clubTiersCard) clubTiersCard.hidden = false;
    if (clubCustomerSections) clubCustomerSections.hidden = false;
    if (clubOwnerStudio) clubOwnerStudio.hidden = true;

    if (headerBtn) headerBtn.classList.remove('signed-in');
    if (headerAvatar) headerAvatar.innerHTML = `<i class="bi bi-person-fill"></i>`;
    if (headerLabel) headerLabel.textContent = 'Log In';

    if (clubGuest && clubMember) {
      clubGuest.hidden = false;
      clubMember.hidden = true;
    }

    if (modalGuest && modalAccount) {
      modalGuest.hidden = false;
      modalAccount.hidden = true;
    }
  }
}

function openAuthModal(defaultTab = 'signin') {
  setAuthTab(defaultTab);
  renderAuthUI();
  document.getElementById('authModalBackdrop').hidden = false;
}

function closeAuthModal() {
  document.getElementById('authModalBackdrop').hidden = true;
}

function setAuthTab(tab) {
  const isSignIn = tab === 'signin';
  const isSignUp = tab === 'signup';
  const isOwner = tab === 'owner';
  document.getElementById('tabSignIn')?.classList.toggle('active', isSignIn);
  document.getElementById('tabSignUp')?.classList.toggle('active', isSignUp);
  document.getElementById('tabOwner')?.classList.toggle('active', isOwner);
  const signInForm = document.getElementById('modalSignInForm');
  const signUpForm = document.getElementById('modalSignUpForm');
  const ownerForm = document.getElementById('modalOwnerSignInForm');
  if (signInForm) signInForm.hidden = !isSignIn;
  if (signUpForm) signUpForm.hidden = !isSignUp;
  if (ownerForm) ownerForm.hidden = !isOwner;
}

// Quick View Modal
function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;
  const sel = state.selectedVariants[productId];
  const body = document.getElementById('quickViewBody');

  body.innerHTML = `
    <div class="qv-media">
      <img src="${product.image}" alt="${product.name}" />
    </div>
    <div class="qv-details">
      <span class="section-kicker"><i class="bi bi-stars"></i> ${product.badge} · ${product.category}</span>
      <h2 id="qvTitle">${product.name}</h2>
      <div class="price-stack">
        <span class="product-price">${formatMoney(product.price)}</span>
        ${product.comparePrice ? `<span class="product-compare-price">${formatMoney(product.comparePrice)}</span>` : ''}
      </div>
      <p class="qv-desc">${product.description}</p>

      <div class="qv-specs">
        <div class="qv-spec-pill">
          <strong>Fit &amp; Sizing</strong>
          ${product.fit}
        </div>
        <div class="qv-spec-pill">
          <strong>Fabric Spec</strong>
          ${product.fabric}
        </div>
      </div>

      <div>
        <div class="product-category" style="margin-bottom:0.4rem;">Color: <span>${sel.color}</span></div>
        <div class="swatch-row">
          ${product.colors
            .map(
              (c) => `
            <button
              type="button"
              class="swatch-btn ${sel.color === c.name ? 'active' : ''}"
              style="background-color:${c.hex};"
              data-qv-color="${c.name}"
              title="${c.name}"
            ></button>
          `
            )
            .join('')}
        </div>
      </div>

      <div>
        <div class="product-category" style="margin-bottom:0.4rem;">Select Size</div>
        <div class="size-row">
          ${product.sizes
            .map(
              (s) => `
            <button type="button" class="size-pill ${sel.size === s ? 'active' : ''}" data-qv-size="${s}">${s}</button>
          `
            )
            .join('')}
        </div>
      </div>

      <button type="button" class="btn-accent btn-full" id="qvAddBtn">
        <i class="bi bi-bag-plus-fill"></i> Add to Bag — ${formatMoney(product.price)}
      </button>
    </div>
  `;

  body.querySelectorAll('[data-qv-color]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedVariants[product.id].color = btn.dataset.qvColor;
      openQuickView(product.id);
      renderProducts();
    });
  });

  body.querySelectorAll('[data-qv-size]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedVariants[product.id].size = btn.dataset.qvSize;
      openQuickView(product.id);
      renderProducts();
    });
  });

  document.getElementById('qvAddBtn').addEventListener('click', () => {
    addToCart(product.id);
    document.getElementById('quickViewBackdrop').hidden = true;
  });

  document.getElementById('quickViewBackdrop').hidden = false;
}

// Mystery Box Interactive UI (no price, purely interactive outfit reveal)
function pickMysteryCombo(mixType) {
  const hoodies = PRODUCTS.filter((p) => p.category === 'hoodies');
  const jackets = PRODUCTS.filter((p) => p.category === 'jackets');
  const tracks = PRODUCTS.filter((p) => p.category === 'trackpants');

  const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  if (mixType === 'Hoodie + Track') {
    return [pickRandom(hoodies), pickRandom(tracks), pickRandom(hoodies.filter((h, i) => i % 2 === 1) || hoodies)];
  }
  if (mixType === 'Track + Jacket') {
    return [pickRandom(jackets), pickRandom(tracks), pickRandom(jackets.filter((j, i) => i % 2 === 0) || jackets)];
  }
  return [pickRandom(hoodies), pickRandom(jackets), pickRandom(tracks)];
}

// Event Setup
function initEvents() {
  const productGrid = document.getElementById('productGrid');
  if (productGrid) {
    productGrid.addEventListener('click', (e) => {
      const target = e.target.closest('[data-action]');
      if (!target) return;
      const { action, id } = target.dataset;

      if (action === 'select-color') {
        state.selectedVariants[id].color = target.dataset.color;
        renderProducts();
      } else if (action === 'select-size') {
        state.selectedVariants[id].size = target.dataset.size;
        renderProducts();
      } else if (action === 'add-to-cart') {
        addToCart(id);
      } else if (action === 'quick-view') {
        openQuickView(id);
      } else if (action === 'wishlist') {
        const idx = state.wishlist.indexOf(id);
        if (idx === -1) {
          state.wishlist.push(id);
          showToast('Saved to your Athlete Wishlist');
        } else {
          state.wishlist.splice(idx, 1);
          showToast('Removed from Wishlist');
        }
        saveJSON(STORAGE_KEYS.WISHLIST, state.wishlist);
        renderProducts();
        renderAuthUI();
      }
    });
  }

  document.querySelectorAll('.filter-tab').forEach((btn) => {
    btn.addEventListener('click', () => setFilter(btn.dataset.filter));
  });

  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderProducts();
    });
  }

  const resetBtn = document.getElementById('resetFiltersBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.search = '';
      const searchInput = document.getElementById('globalSearchInput');
      if (searchInput) searchInput.value = '';
      setFilter(defaultFilterFromBody);
    });
  }

  // Search Drawer
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchInput = document.getElementById('globalSearchInput');
  const searchDrawer = document.getElementById('searchDrawer');

  if (searchToggleBtn && searchDrawer && searchInput) {
    if (urlQuery) {
      searchDrawer.hidden = false;
      searchInput.value = urlQuery;
    }

    searchToggleBtn.addEventListener('click', () => {
      searchDrawer.hidden = !searchDrawer.hidden;
      if (!searchDrawer.hidden) searchInput.focus();
    });

    document.getElementById('closeSearchBtn').addEventListener('click', () => {
      searchDrawer.hidden = true;
    });

    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      if (productGrid) {
        renderProducts();
      }
    });

    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !productGrid) {
        e.preventDefault();
        const q = searchInput.value.trim();
        window.location.href = q ? `all-drops.html?q=${encodeURIComponent(q)}` : 'all-drops.html';
      }
    });
  }

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const nav = document.getElementById('mobileNav');
      if (nav) nav.hidden = !nav.hidden;
    });
  }

  // Cart Drawer Events
  document.getElementById('openCartBtn')?.addEventListener('click', openCartDrawer);
  document.getElementById('footerCartLink')?.addEventListener('click', openCartDrawer);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('cartBackdrop')?.addEventListener('click', closeCartDrawer);

  document.getElementById('cartItemsContainer')?.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-cart-inc]');
    const dec = e.target.closest('[data-cart-dec]');
    const rem = e.target.closest('[data-cart-remove]');
    if (inc) updateCartQty(Number(inc.dataset.cartInc), 1);
    if (dec) updateCartQty(Number(dec.dataset.cartDec), -1);
    if (rem) removeCartItem(Number(rem.dataset.cartRemove));
  });

  // Wishlist quick-add delegation inside modal & club page
  document.addEventListener('click', (e) => {
    const wishAdd = e.target.closest('[data-wish-add]');
    if (wishAdd) {
      addToCart(wishAdd.dataset.wishAdd);
    }
  });

  function getCartTotals() {
    const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_COST;
    const total = subtotal + shipping;
    const itemCount = state.cart.reduce((s, i) => s + i.qty, 0);
    return { subtotal, shipping, total, itemCount };
  }

  function setCheckoutStep(step) {
    const stepShip = document.getElementById('checkoutStepShipment');
    const stepUpi = document.getElementById('checkoutStepUpi');
    const stepConf = document.getElementById('checkoutStepConfirmed');
    const pillShip = document.getElementById('stepPillShipment');
    const pillUpi = document.getElementById('stepPillUpi');
    if (stepShip) stepShip.hidden = step !== 'shipment';
    if (stepUpi) stepUpi.hidden = step !== 'upi';
    if (stepConf) stepConf.hidden = step !== 'confirmed';
    pillShip?.classList.toggle('active', step === 'shipment');
    pillUpi?.classList.toggle('active', step === 'upi' || step === 'confirmed');
  }

  function openCheckoutModal() {
    if (state.cart.length === 0) return;
    const saved = state.shippingInfo || {};
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val || '';
    };
    setVal('shipFullName', saved.fullName || state.user?.name || '');
    setVal('shipPhone', saved.phone || state.user?.phone || '');
    setVal('shipEmail', saved.email || state.user?.email || '');
    setVal('shipPincode', saved.pincode || '');
    setVal('shipAddressLine', saved.addressLine || '');
    setVal('shipLandmark', saved.landmark || '');
    setVal('shipCity', saved.city || '');
    setVal('shipState', saved.state || '');
    setVal('shipNotes', saved.notes || '');

    document.getElementById('checkoutShipmentError').hidden = true;
    document.getElementById('checkoutUpiError').hidden = true;
    setCheckoutStep('shipment');
    document.getElementById('checkoutModalBackdrop').hidden = false;
  }

  function closeCheckoutModal() {
    const backdrop = document.getElementById('checkoutModalBackdrop');
    if (backdrop) backdrop.hidden = true;
  }

  // Checkout Simulation (Requires Customer Login -> Shipment Details -> Prepaid UPI Only)
  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (state.cart.length === 0) return;

    if (!state.user) {
      closeCartDrawer();
      showToast('Please log in to complete your purchase.');
      if (document.body.dataset.page === 'member-club') {
        const custTab = document.getElementById('clubTabCustomer');
        custTab?.click();
        const noticeEl = document.getElementById('checkoutRedirectNotice');
        if (noticeEl) noticeEl.hidden = false;
        document.getElementById('member-access')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        document.getElementById('homeLoginEmail')?.focus();
      } else {
        window.location.href = 'member-club.html?login=customer&checkout=1';
      }
      return;
    }

    closeCartDrawer();
    openCheckoutModal();
  });

  document.getElementById('closeCheckoutModalBtn')?.addEventListener('click', closeCheckoutModal);
  document.getElementById('checkoutModalBackdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'checkoutModalBackdrop') closeCheckoutModal();
  });

  document.getElementById('checkoutShipmentForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('shipFullName').value.trim();
    const phoneRaw = document.getElementById('shipPhone').value.trim();
    const phoneDigits = phoneRaw.replace(/\D/g, '');
    const email = document.getElementById('shipEmail').value.trim();
    const pincode = document.getElementById('shipPincode').value.trim().replace(/\D/g, '');
    const addressLine = document.getElementById('shipAddressLine').value.trim();
    const landmark = document.getElementById('shipLandmark').value.trim();
    const city = document.getElementById('shipCity').value.trim();
    const shipState = document.getElementById('shipState').value.trim();
    const notes = document.getElementById('shipNotes').value.trim();
    const err = document.getElementById('checkoutShipmentError');

    if (fullName.length < 2) {
      err.textContent = 'Please enter the recipient full name.';
      err.hidden = false;
      return;
    }
    if (phoneDigits.length < 10) {
      err.textContent = 'Please enter a valid 10-digit mobile number for shipment updates.';
      err.hidden = false;
      return;
    }
    if (!email.includes('@')) {
      err.textContent = 'Please enter a valid email address.';
      err.hidden = false;
      return;
    }
    if (pincode.length !== 6) {
      err.textContent = 'Please enter a valid 6-digit PIN code.';
      err.hidden = false;
      return;
    }
    if (addressLine.length < 5 || landmark.length < 2 || city.length < 2 || shipState.length < 2) {
      err.textContent = 'Please fill complete street address, landmark, city, and state for shipment.';
      err.hidden = false;
      return;
    }

    err.hidden = true;
    state.shippingInfo = {
      fullName,
      phone: phoneRaw,
      email,
      pincode,
      addressLine,
      landmark,
      city,
      state: shipState,
      notes
    };
    saveJSON(STORAGE_KEYS.SHIPPING_INFO, state.shippingInfo);

    const { total } = getCartTotals();
    document.getElementById('upiSummaryRecipient').textContent = `${fullName} · ${phoneRaw}`;
    document.getElementById('upiSummaryAddress').textContent = `${addressLine}, ${landmark}, ${city}, ${shipState} - ${pincode}`;
    document.getElementById('upiPayAmountText').textContent = formatMoney(total);
    document.getElementById('upiPayAmountSmall').textContent = formatMoney(total);

    const upiLink = document.getElementById('openUpiAppLink');
    if (upiLink) {
      upiLink.href = `upi://pay?pa=${encodeURIComponent(UPI_PAYMENT_DETAILS.upiId)}&pn=${encodeURIComponent(
        UPI_PAYMENT_DETAILS.payeeName
      )}&am=${encodeURIComponent(String(Math.round(total)))}&cu=INR&tn=${encodeURIComponent('GENFLAIR Prepaid Order')}`;
    }

    setCheckoutStep('upi');
    showToast('No COD available — please complete payment via UPI.');
  });

  document.getElementById('backToShipmentBtn')?.addEventListener('click', () => {
    setCheckoutStep('shipment');
  });

  document.getElementById('copyUpiIdBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard?.writeText(UPI_PAYMENT_DETAILS.upiId);
    } catch {
      // Ignore clipboard fallback errors
    }
    showToast(`Copied UPI ID: ${UPI_PAYMENT_DETAILS.upiId}`);
  });

  document.getElementById('checkoutUpiForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (state.cart.length === 0 || !state.shippingInfo) return;

    const customerUpiId = document.getElementById('customerUpiIdInput').value.trim();
    const utr = document.getElementById('upiUtrInput').value.trim();
    const err = document.getElementById('checkoutUpiError');

    if (!customerUpiId.includes('@') || customerUpiId.length < 5) {
      err.textContent = 'Please enter your valid UPI ID (e.g. name@okaxis or 98xxxxxx@ybl).';
      err.hidden = false;
      return;
    }
    if (utr.length < 6) {
      err.textContent = 'Please enter your UPI Transaction / UTR Reference Number.';
      err.hidden = false;
      return;
    }
    err.hidden = true;

    const { total, itemCount } = getCartTotals();
    const s = state.shippingInfo;
    const itemSummary = state.cart.map((i) => `${i.name} (${i.size}, ${i.color}) x${i.qty}`).join(', ');
    const orderId = 'GF-' + Math.floor(100000 + Math.random() * 900000);

    const newOrder = {
      id: orderId,
      accountEmail: state.user?.email || s.email,
      customer: s.fullName,
      phone: s.phone,
      email: s.email,
      address: `${s.addressLine}, ${s.landmark}, ${s.city}, ${s.state} - ${s.pincode}`,
      notes: s.notes,
      paymentMethod: 'UPI Prepaid (No COD)',
      payeeUpiId: UPI_PAYMENT_DETAILS.upiId,
      customerUpiId,
      utr,
      itemSummary,
      items: itemCount,
      total,
      status: 'Pending',
      date: new Date().toLocaleDateString()
    };

    state.orders.unshift(newOrder);
    saveJSON(STORAGE_KEYS.ORDERS, state.orders);

    state.cart = [];
    saveJSON(STORAGE_KEYS.CART, state.cart);
    e.target.reset();
    renderCart();
    renderAuthUI();

    document.getElementById('confirmedOrderTitle').textContent = `Order #${orderId} — ${formatMoney(total)}`;
    document.getElementById('confirmedOrderMeta').textContent = `${s.fullName} · ${s.phone} · ${newOrder.address}`;
    const mailTargetEl = document.getElementById('confirmedMailTarget');
    const mailStatusEl = document.getElementById('confirmedMailStatusText');
    const mailtoFallbackEl = document.getElementById('ownerMailtoFallbackLink');
    if (mailTargetEl) mailTargetEl.textContent = OWNER_ACCOUNT.email;
    if (mailStatusEl) mailStatusEl.textContent = 'Sending order details email to owner...';
    if (mailtoFallbackEl) mailtoFallbackEl.hidden = true;
    setCheckoutStep('confirmed');
    showToast(`Order #${orderId} confirmed!`);

    try {
      const resp = await fetch('/api/notify-owner', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrder)
      });
      const data = await resp.json();
      if (data.ok && data.delivery === 'sent_smtp') {
        if (mailStatusEl) mailStatusEl.textContent = `Order email sent directly to ${OWNER_ACCOUNT.email}.`;
      } else {
        if (mailStatusEl) {
          mailStatusEl.textContent = `Order notification logged on server for ${OWNER_ACCOUNT.email}. Click "Open Mail App" to send immediately from your email client.`;
        }
        if (mailtoFallbackEl && data.mailtoUrl) {
          mailtoFallbackEl.href = data.mailtoUrl;
          mailtoFallbackEl.hidden = false;
        }
      }
    } catch {
      const subject = `New GENFLAIR Order #${orderId} — Rs. ${Math.round(total)}`;
      const body = `Customer: ${s.fullName}\nMobile: ${s.phone}\nEmail: ${s.email}\nAddress: ${newOrder.address}\nItems: ${itemSummary}\nTotal: Rs. ${Math.round(total)}\nCustomer UPI: ${customerUpiId}\nUTR: ${utr}`;
      if (mailStatusEl) {
        mailStatusEl.textContent = `Could not reach mail server automatically. Click "Open Mail App" to notify ${OWNER_ACCOUNT.email}.`;
      }
      if (mailtoFallbackEl) {
        mailtoFallbackEl.href = `mailto:${OWNER_ACCOUNT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        mailtoFallbackEl.hidden = false;
      }
    }
  });

  document.getElementById('closeConfirmedOrderBtn')?.addEventListener('click', closeCheckoutModal);

  const resumeCheckoutAfterAuth = () => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('checkout') === '1' && state.cart.length > 0) {
      params.delete('checkout');
      params.delete('login');
      const nextUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
      window.history.replaceState({}, '', nextUrl);
      openCheckoutModal();
    }
  };

  // Member Club Inline Login Form
  document.getElementById('homeInlineLoginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('homeLoginEmail').value;
    const phone = document.getElementById('homeLoginPhone')?.value || '';
    const pass = document.getElementById('homeLoginPassword').value;
    const err = document.getElementById('homeLoginError');

    const res = signInUser(email, pass, phone);
    if (!res.ok) {
      err.textContent = res.error;
      err.hidden = false;
    } else {
      err.hidden = true;
      showToast(`Welcome back, ${state.user.name.split(' ')[0]}!`);
      resumeCheckoutAfterAuth();
    }
  });

  document.getElementById('demoLoginBtn')?.addEventListener('click', () => {
    document.getElementById('homeLoginEmail').value = 'sam@genflair.fit';
    const phoneInput = document.getElementById('homeLoginPhone');
    if (phoneInput) phoneInput.value = '9876543210';
    document.getElementById('homeLoginPassword').value = 'password123';
    document.getElementById('homeLoginError').hidden = true;
    signInUser('sam@genflair.fit', 'password123', '9876543210');
    showToast('Signed in as Demo Athlete (Sam Rivera)!');
    resumeCheckoutAfterAuth();
  });

  // Customer Portal Tabs (Your Orders / Saved Wishlist) & Order ID Tracking Filter
  const setCustomerPortalTab = (tabName) => {
    document.querySelectorAll('[data-cust-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.custTab === tabName);
    });
    const ordersPane = document.getElementById('custPaneOrders');
    const wishPane = document.getElementById('custPaneWishlist');
    if (ordersPane) ordersPane.hidden = tabName !== 'orders';
    if (wishPane) wishPane.hidden = tabName !== 'wishlist';
  };
  document.querySelectorAll('[data-cust-tab]').forEach((btn) => {
    btn.addEventListener('click', () => setCustomerPortalTab(btn.dataset.custTab));
  });
  document.getElementById('customerOrderTrackInput')?.addEventListener('input', (e) => {
    renderCustomerOrderCards(document.getElementById('clubOrdersContainer'), e.target.value);
  });

  document.getElementById('openSignupFromHome')?.addEventListener('click', () => openAuthModal('signup'));
  document.getElementById('headerLoginBtn')?.addEventListener('click', () => openAuthModal('signin'));
  document.getElementById('footerLoginLink')?.addEventListener('click', () => openAuthModal('signin'));
  document.getElementById('footerOwnerLoginLink')?.addEventListener('click', () => {
    window.location.href = 'owner-login.html';
  });
  document.getElementById('openAccountDashboardBtn')?.addEventListener('click', () => openAuthModal('signin'));

  document.getElementById('homeSignOutBtn')?.addEventListener('click', signOutUser);
  document.getElementById('modalSignOutBtn')?.addEventListener('click', () => {
    signOutUser();
    closeAuthModal();
  });

  // Member Club Portal Tab Switcher (Customer vs Owner)
  const clubTabCustomer = document.getElementById('clubTabCustomer');
  const clubTabOwner = document.getElementById('clubTabOwner');
  const setClubLoginTab = (mode) => {
    const isOwner = mode === 'owner';
    clubTabCustomer?.classList.toggle('active', !isOwner);
    clubTabOwner?.classList.toggle('active', isOwner);
    const custForm = document.getElementById('homeInlineLoginForm');
    const ownerForm = document.getElementById('clubOwnerLoginForm');
    const custFooter = document.getElementById('clubCustomerFooter');
    const checkoutNotice = document.getElementById('checkoutRedirectNotice');
    if (custForm) custForm.hidden = isOwner;
    if (ownerForm) ownerForm.hidden = !isOwner;
    if (custFooter) custFooter.hidden = isOwner;
    if (checkoutNotice && isOwner) checkoutNotice.hidden = true;
  };
  clubTabCustomer?.addEventListener('click', () => setClubLoginTab('customer'));
  clubTabOwner?.addEventListener('click', () => setClubLoginTab('owner'));

  const pageQueryParams = new URLSearchParams(window.location.search);
  if (document.body.dataset.page === 'member-club') {
    if (pageQueryParams.get('tab') === 'orders') {
      setCustomerPortalTab('orders');
    } else if (pageQueryParams.get('tab') === 'wishlist') {
      setCustomerPortalTab('wishlist');
    }
    if (pageQueryParams.get('login') === 'owner') {
      setClubLoginTab('owner');
    } else if (pageQueryParams.get('checkout') === '1' && !state.user) {
      setClubLoginTab('customer');
      const checkoutNotice = document.getElementById('checkoutRedirectNotice');
      if (checkoutNotice) checkoutNotice.hidden = false;
      setTimeout(() => document.getElementById('homeLoginEmail')?.focus(), 80);
    }
  }

  document.getElementById('clubOwnerLoginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('clubOwnerEmail').value;
    const pass = document.getElementById('clubOwnerPassword').value;
    const err = document.getElementById('clubOwnerError');
    const res = signInOwner(email, pass);
    if (!res.ok) {
      err.textContent = res.error;
      err.hidden = false;
    } else {
      err.hidden = true;
      showToast('Signed in as Brand Owner!');
    }
  });

  // Auth Modal Events
  document.getElementById('closeAuthModalBtn')?.addEventListener('click', closeAuthModal);
  document.getElementById('authModalBackdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'authModalBackdrop') closeAuthModal();
  });
  document.getElementById('tabSignIn')?.addEventListener('click', () => setAuthTab('signin'));
  document.getElementById('tabSignUp')?.addEventListener('click', () => setAuthTab('signup'));
  document.getElementById('tabOwner')?.addEventListener('click', () => setAuthTab('owner'));

  document.getElementById('modalDemoBtn')?.addEventListener('click', () => {
    document.getElementById('modalLoginEmail').value = 'sam@genflair.fit';
    const phoneInput = document.getElementById('modalLoginPhone');
    if (phoneInput) phoneInput.value = '9876543210';
    document.getElementById('modalLoginPassword').value = 'password123';
  });

  document.getElementById('modalSignInForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('modalLoginEmail').value;
    const phone = document.getElementById('modalLoginPhone')?.value || '';
    const pass = document.getElementById('modalLoginPassword').value;
    const err = document.getElementById('modalSignInError');
    const res = signInUser(email, pass, phone);
    if (!res.ok) {
      err.textContent = res.error;
      err.hidden = false;
    } else {
      err.hidden = true;
      closeAuthModal();
      showToast(`Signed in as ${state.user.name}`);
      resumeCheckoutAfterAuth();
    }
  });

  document.getElementById('modalOwnerSignInForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('modalOwnerEmail').value;
    const pass = document.getElementById('modalOwnerPassword').value;
    const err = document.getElementById('modalOwnerSignInError');
    const res = signInOwner(email, pass);
    if (!res.ok) {
      err.textContent = res.error;
      err.hidden = false;
    } else {
      err.hidden = true;
      closeAuthModal();
      showToast('Brand Owner access unlocked!');
    }
  });

  document.getElementById('modalSignUpForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const phone = document.getElementById('signupPhone')?.value || '';
    const pass = document.getElementById('signupPassword').value;
    const err = document.getElementById('modalSignUpError');
    const res = registerUser(name, email, pass, phone);
    if (!res.ok) {
      err.textContent = res.error;
      err.hidden = false;
    } else {
      err.hidden = true;
      closeAuthModal();
      showToast(`Welcome to GENFLAIR, ${state.user.name}!`);
      resumeCheckoutAfterAuth();
    }
  });

  // Owner Studio Controls (Orders, Products & Website Settings)
  document.querySelectorAll('[data-owner-tab]').forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
      const target = tabBtn.dataset.ownerTab;
      document.querySelectorAll('[data-owner-tab]').forEach((b) => b.classList.toggle('active', b === tabBtn));
      const paneMap = {
        orders: 'ownerPaneOrders',
        products: 'ownerPaneProducts',
        website: 'ownerPaneWebsite'
      };
      Object.entries(paneMap).forEach(([key, paneId]) => {
        const el = document.getElementById(paneId);
        if (el) el.hidden = key !== target;
      });
    });
  });

  document.getElementById('ownerAddOrderBtn')?.addEventListener('click', () => {
    const orderId = 'GF-' + Math.floor(100000 + Math.random() * 900000);
    state.orders.unshift({
      id: orderId,
      customer: 'Manual Owner Entry',
      items: 1,
      total: 999,
      status: 'Pending',
      date: new Date().toLocaleDateString()
    });
    saveJSON(STORAGE_KEYS.ORDERS, state.orders);
    renderAuthUI();
    showToast(`Added manual order #${orderId}`);
  });

  document.getElementById('ownerOrdersContainer')?.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-order-save]');
    const delBtn = e.target.closest('[data-order-del]');
    if (saveBtn) {
      const id = saveBtn.dataset.orderSave;
      const ord = state.orders.find((o) => o.id === id);
      if (!ord) return;
      const row = saveBtn.closest('[data-order-row]');
      const itemsVal = Math.max(1, Number(row.querySelector('[data-order-items]').value) || 1);
      const totalVal = Math.max(0, Number(row.querySelector('[data-order-total]').value) || 0);
      const statusVal = row.querySelector('[data-order-status]').value;
      ord.items = itemsVal;
      ord.total = totalVal;
      ord.status = statusVal;
      saveJSON(STORAGE_KEYS.ORDERS, state.orders);
      renderAuthUI();
      showToast(`Updated Order #${id} (${statusVal})`);
    } else if (delBtn) {
      const id = delBtn.dataset.orderDel;
      state.orders = state.orders.filter((o) => o.id !== id);
      saveJSON(STORAGE_KEYS.ORDERS, state.orders);
      renderAuthUI();
      showToast(`Deleted Order #${id}`);
    }
  });

  document.getElementById('ownerPriceListContainer')?.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-prod-save]');
    const toggleBtn = e.target.closest('[data-prod-toggle]');
    const delBtn = e.target.closest('[data-prod-del]');

    if (saveBtn) {
      const id = saveBtn.dataset.prodSave;
      const row = saveBtn.closest('[data-prod-row]');
      const name = row.querySelector('[data-prod-name]').value.trim();
      const badge = row.querySelector('[data-prod-badge]').value.trim();
      const price = Math.max(1, Number(row.querySelector('[data-prod-price]').value) || 1);
      const comparePrice = Math.max(0, Number(row.querySelector('[data-prod-compare]').value) || 0);
      const prev = state.catalogOverrides[id] || {};
      state.catalogOverrides[id] = { ...prev, name: name || prev.name, badge, price, comparePrice };
      saveJSON(STORAGE_KEYS.CATALOG_OVERRIDES, state.catalogOverrides);
      rebuildCatalogAndConfig();
      renderProducts();
      renderAuthUI();
      showToast('Product updated across storefront!');
    } else if (toggleBtn) {
      const id = toggleBtn.dataset.prodToggle;
      const prod = PRODUCTS.find((p) => p.id === id);
      if (!prod) return;
      const prev = state.catalogOverrides[id] || {};
      state.catalogOverrides[id] = { ...prev, hidden: !prod.hidden };
      saveJSON(STORAGE_KEYS.CATALOG_OVERRIDES, state.catalogOverrides);
      rebuildCatalogAndConfig();
      renderProducts();
      renderAuthUI();
      showToast(prod.hidden ? 'Product shown on storefront' : 'Product hidden from storefront');
    } else if (delBtn) {
      const id = delBtn.dataset.prodDel;
      state.customProducts = state.customProducts.filter((p) => p.id !== id);
      delete state.catalogOverrides[id];
      saveJSON(STORAGE_KEYS.CUSTOM_PRODUCTS, state.customProducts);
      saveJSON(STORAGE_KEYS.CATALOG_OVERRIDES, state.catalogOverrides);
      rebuildCatalogAndConfig();
      renderProducts();
      renderAuthUI();
      showToast('Custom product removed');
    }
  });

  document.getElementById('resetOwnerPricesBtn')?.addEventListener('click', () => {
    state.catalogOverrides = {};
    saveJSON(STORAGE_KEYS.CATALOG_OVERRIDES, {});
    rebuildCatalogAndConfig();
    renderProducts();
    renderAuthUI();
    showToast('Catalog prices & visibility reset to defaults');
  });

  document.getElementById('ownerAddProductForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('newProdName').value.trim();
    const category = document.getElementById('newProdCat').value;
    const price = Math.max(1, Number(document.getElementById('newProdPrice').value) || 799);
    const comparePrice = Math.max(0, Number(document.getElementById('newProdCompare').value) || 1499);
    const badge = document.getElementById('newProdBadge').value.trim() || 'New Drop';
    const image = document.getElementById('newProdImg').value;
    if (!name) return;

    const newProduct = {
      id: 'gf-custom-' + Date.now(),
      name,
      category,
      subTags: [category],
      badge,
      badgeClass: 'badge-volt',
      price,
      comparePrice,
      rating: 5.0,
      reviews: 1,
      fit: 'Regular Athletic Fit',
      fabric: 'GENFLAIR Signature Fabric',
      image,
      sizes: ['M', 'L', 'XL'],
      colors: [{ name: 'Signature', hex: '#141720' }],
      description: `${name} — added via GENFLAIR Brand Owner Studio.`
    };
    state.customProducts.push(newProduct);
    saveJSON(STORAGE_KEYS.CUSTOM_PRODUCTS, state.customProducts);
    rebuildCatalogAndConfig();
    renderProducts();
    renderAuthUI();
    e.target.reset();
    showToast(`Added "${name}" to storefront!`);
  });

  document.getElementById('ownerSiteConfigForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.siteConfig = {
      announcement: document.getElementById('cfgBannerText').value.trim() || DEFAULT_SITE_CONFIG.announcement,
      heroTitle: document.getElementById('cfgHeroTitle').value.trim() || DEFAULT_SITE_CONFIG.heroTitle,
      heroSub: document.getElementById('cfgHeroSub').value.trim() || DEFAULT_SITE_CONFIG.heroSub,
      freeShippingThreshold: Math.max(0, Number(document.getElementById('cfgFreeShip').value) || DEFAULT_SITE_CONFIG.freeShippingThreshold),
      shippingCost: Math.max(0, Number(document.getElementById('cfgShipCost').value) || 0),
      mysteryPrice: Math.max(0, Number(document.getElementById('cfgMysteryPrice').value) || DEFAULT_SITE_CONFIG.mysteryPrice),
      mysteryComparePrice: Math.max(0, Number(document.getElementById('cfgMysteryCompare').value) || DEFAULT_SITE_CONFIG.mysteryComparePrice)
    };
    saveJSON(STORAGE_KEYS.SITE_CONFIG, state.siteConfig);
    rebuildCatalogAndConfig();
    applySiteConfigToDOM();
    renderCart();
    renderAuthUI();
    showToast('Website settings saved across all pages!');
  });

  document.getElementById('resetSiteConfigBtn')?.addEventListener('click', () => {
    state.siteConfig = { ...DEFAULT_SITE_CONFIG };
    saveJSON(STORAGE_KEYS.SITE_CONFIG, state.siteConfig);
    rebuildCatalogAndConfig();
    applySiteConfigToDOM();
    renderCart();
    renderAuthUI();
    showToast('Website settings reset to defaults');
  });

  // Quick View Close
  document.getElementById('closeQvBtn')?.addEventListener('click', () => {
    document.getElementById('quickViewBackdrop').hidden = true;
  });
  document.getElementById('quickViewBackdrop')?.addEventListener('click', (e) => {
    if (e.target.id === 'quickViewBackdrop') {
      document.getElementById('quickViewBackdrop').hidden = true;
    }
  });

  // Interactive Mystery Box Reveal UI (on all-drops.html — no price, UI-only reveal)
  const mysterySizeGroup = document.getElementById('mysterySizeGroup');
  const mysteryMixGroup = document.getElementById('mysteryMixGroup');
  const revealBtn = document.getElementById('revealMysteryBoxBtn');
  const shuffleBtn = document.getElementById('shuffleMysteryBoxBtn');
  const revealPanel = document.getElementById('mysteryRevealPanel');
  const revealGrid = document.getElementById('mysteryRevealGrid');
  const revealTitle = document.getElementById('mysteryRevealTitle');

  if (mysterySizeGroup && mysteryMixGroup && revealBtn && revealPanel && revealGrid) {
    let mysterySize = 'M';
    let mysteryMix = 'Street + Gym';

    const renderReveal = () => {
      const combo = pickMysteryCombo(mysteryMix);
      revealTitle.textContent = `Your ${mysteryMix} (${mysterySize}) Reveal`;
      revealGrid.innerHTML = combo
        .map(
          (item) => `
          <div class="mystery-reveal-item">
            <img src="${item.image}" alt="${item.name}" />
            <div class="mystery-reveal-meta">
              <strong>${item.name}</strong>
              <span>${item.fit}</span>
              <button type="button" class="btn-outline" style="padding: 0.45rem 0.85rem; font-size: 0.78rem; margin-top: auto;" data-mystery-qv="${item.id}">
                <i class="bi bi-eye"></i> Inspect Piece
              </button>
            </div>
          </div>
        `
        )
        .join('');
      revealPanel.hidden = false;
    };

    mysterySizeGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mystery-size]');
      if (!btn) return;
      mysterySize = btn.dataset.mysterySize;
      mysterySizeGroup.querySelectorAll('.mystery-pill-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    });

    mysteryMixGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-mystery-mix]');
      if (!btn) return;
      mysteryMix = btn.dataset.mysteryMix;
      mysteryMixGroup.querySelectorAll('.mystery-pill-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    });

    revealBtn.addEventListener('click', () => {
      renderReveal();
      showToast(`Mystery Box revealed for Size ${mysterySize}!`);
    });

    shuffleBtn?.addEventListener('click', renderReveal);

    revealGrid.addEventListener('click', (e) => {
      const qvBtn = e.target.closest('[data-mystery-qv]');
      if (qvBtn) {
        openQuickView(qvBtn.dataset.mysteryQv);
      }
    });
  }

  // Newsletter
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    if (input) input.value = '';
    showToast('You are on the Drop 05 early access list!');
  });
}

// Boot
injectSharedOverlays();
applySiteConfigToDOM();
renderProducts();
renderCart();
renderAuthUI();
initEvents();
