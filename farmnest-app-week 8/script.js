/* =========================================================
   FarmNest — sample data
   (No backend is wired up yet — swap this for your Firebase
   reads/writes wherever you see the "DATA SOURCE" comments.)
   ========================================================= */
const CATEGORY_ICONS = {
  Dairy: 'fa-cheese',
  Vegetables: 'fa-carrot',
  Fruits: 'fa-apple-whole',
  Homemade: 'fa-jar',
  Other: 'fa-leaf'
};

const PRODUCTS = [
  { id: 1, name: 'Fresh Cow Milk', price: 120, unit: 'litre', category: 'Dairy', seller: 'Ramesh Kumar', location: 'Mahendranagar', rating: 4.8, img: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&q=80' },
  { id: 2, name: 'Organic Spinach', price: 60, unit: 'kg', category: 'Vegetables', seller: 'Sita Thapa', location: 'Bhaktapur', rating: 4.6, img: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&q=80' },
  { id: 3, name: 'Himalayan Apples', price: 220, unit: 'kg', category: 'Fruits', seller: 'Krishna Gurung', location: 'Jumla', rating: 4.9, img: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500&q=80' },
  { id: 4, name: 'Buffalo Ghee', price: 950, unit: 'kg', category: 'Dairy', seller: 'Maya Rai', location: 'Chitwan', rating: 4.9, img: 'https://images.unsplash.com/photo-1631206753348-db44968fd440?w=500&q=80' },
  { id: 5, name: 'Village Honey', price: 480, unit: 'kg', category: 'Homemade', seller: 'Bishnu Adhikari', location: 'Ilam', rating: 4.7, img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=500&q=80' },
  { id: 6, name: 'Fresh Paneer', price: 260, unit: 'kg', category: 'Dairy', seller: 'Anita Shrestha', location: 'Pokhara', rating: 4.5, img: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500&q=80' },
  { id: 7, name: 'Seasonal Tomatoes', price: 55, unit: 'kg', category: 'Vegetables', seller: 'Hari Bahadur', location: 'Kavre', rating: 4.4, img: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500&q=80' },
  { id: 8, name: 'Mustard Pickle', price: 180, unit: 'packet', category: 'Homemade', seller: 'Gita Poudel', location: 'Lalitpur', rating: 4.8, img: 'https://images.unsplash.com/photo-1589135233637-9dbf7cc06a25?w=500&q=80' }
];

// DATA SOURCE: home page hero stats
const STATS = [
  { num: '520+', label: 'Local farmers' },
  { num: '11,400', label: 'Orders delivered' },
  { num: '38 min', label: 'Avg. delivery time' },
  { num: '14', label: 'Districts covered' }
];

// DATA SOURCE: profile page
const PROFILE_STATS = [
  { num: '48', label: 'Listings' },
  { num: '312', label: 'Orders' },
  { num: '4.9', label: 'Rating' }
];

const ACCOUNT_MENU = [
  { icon: 'fa-user-pen', label: 'Edit profile' },
  { icon: 'fa-location-dot', label: 'Delivery address' },
  { icon: 'fa-credit-card', label: 'Payment methods' },
  { icon: 'fa-store', label: 'My listings' }
];

const PREFERENCES_MENU = [
  { icon: 'fa-bell', label: 'Push notifications', toggle: true, on: true },
  { icon: 'fa-envelope', label: 'Email updates', toggle: true, on: false },
  { icon: 'fa-language', label: 'Language', arrowLabel: 'English' },
  { icon: 'fa-moon', label: 'Dark mode', toggle: true, on: false }
];

/* =========================================================
   Rendering
   ========================================================= */
function productCard(p) {
  return `
    <div class="product-card" data-id="${p.id}">
      <div class="product-card-img">
        <img src="${p.img}" alt="${p.name}" />
        <span class="stamp-mini">${p.category}</span>
      </div>
      <div class="product-card-body">
        <div class="name">${p.name}</div>
        <div class="price">Rs. ${p.price}<span class="unit">/${p.unit}</span></div>
        <div class="rating"><i class="fa-solid fa-star"></i> ${p.rating}</div>
        <div class="seller-line"><i class="fa-solid fa-user"></i> ${p.seller} · ${p.location}</div>
      </div>
    </div>`;
}

function buyItem(p) {
  return `
    <div class="buy-item" data-id="${p.id}">
      <img src="${p.img}" alt="${p.name}" />
      <div class="buy-info">
        <div class="name">${p.name}</div>
        <div class="price">Rs. ${p.price}<span style="color:var(--ink-soft); font-weight:400;"> /${p.unit}</span></div>
        <div class="rating"><i class="fa-solid fa-star"></i> ${p.rating}</div>
        <div class="seller">${p.seller} · ${p.location}</div>
      </div>
      <button class="order-btn">Order</button>
    </div>`;
}

function renderHome() {
  document.getElementById('homeProductGrid').innerHTML =
    PRODUCTS.slice(0, 8).map(productCard).join('');

  document.getElementById('homeStats').innerHTML = STATS.map(s => `
    <div class="stat-block">
      <div class="num">${s.num}</div>
      <div class="label">${s.label}</div>
    </div>`).join('');

  const cats = Object.keys(CATEGORY_ICONS);
  document.getElementById('homeCategories').innerHTML = cats.map(c => `
    <button class="category-chip" data-quicksearch="${c}">
      <i class="fa-solid ${CATEGORY_ICONS[c]}"></i> ${c}
    </button>`).join('');
}

let activeFilter = 'All';
let currentSort = 'default';
let buySearchTerm = '';

function renderBuyFilters() {
  const cats = ['All', ...Object.keys(CATEGORY_ICONS)];
  document.getElementById('filterContainer').innerHTML = cats.map(c => `
    <button class="filter-chip ${c === activeFilter ? 'active' : ''}" data-filter="${c}">${c}</button>
  `).join('');
}

function renderBuyList() {
  let list = PRODUCTS.filter(p => {
    const matchesCat = activeFilter === 'All' || p.category === activeFilter;
    const matchesSearch = p.name.toLowerCase().includes(buySearchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  if (currentSort === 'price-asc') list = list.slice().sort((a, b) => a.price - b.price);
  if (currentSort === 'price-desc') list = list.slice().sort((a, b) => b.price - a.price);
  if (currentSort === 'rating') list = list.slice().sort((a, b) => b.rating - a.rating);

  document.getElementById('buyList').innerHTML = list.length
    ? list.map(buyItem).join('')
    : `<p style="grid-column:1/-1; color:var(--ink-soft); padding:40px 0; text-align:center;">No listings match that search yet — try a different keyword or category.</p>`;

  document.getElementById('buyResultCount').textContent =
    `Showing ${list.length} listing${list.length === 1 ? '' : 's'}`;
}

function renderProfile() {
  document.getElementById('profileStats').innerHTML = PROFILE_STATS.map(s => `
    <div class="stat">
      <div class="num">${s.num}</div>
      <div class="label">${s.label}</div>
    </div>`).join('');

  document.getElementById('accountMenu').innerHTML = ACCOUNT_MENU.map(m => `
    <button class="menu-item">
      <i class="fa-solid ${m.icon}"></i>
      <span>${m.label}</span>
      <i class="fa-solid fa-chevron-right arrow"></i>
    </button>`).join('');

  document.getElementById('preferencesMenu').innerHTML = PREFERENCES_MENU.map((m, i) => `
    <button class="menu-item" data-pref-index="${i}">
      <i class="fa-solid ${m.icon}"></i>
      <span>${m.label}</span>
      ${m.toggle
        ? `<span class="toggle-wrap"><span class="switch ${m.on ? 'on' : ''}"></span></span>`
        : `<span class="arrow">${m.arrowLabel || ''} <i class="fa-solid fa-chevron-right"></i></span>`
      }
    </button>`).join('');
}

/* =========================================================
   Sell page — live preview
   ========================================================= */
function initSellForm() {
  const nameInput = document.getElementById('sellName');
  const priceInput = document.getElementById('sellPrice');
  const unitInput = document.getElementById('sellUnit');
  const descInput = document.getElementById('sellDesc');
  const catSelector = document.getElementById('categorySelector');
  const imageInput = document.getElementById('sellImageInput');
  const uploadText = document.getElementById('uploadBtnText');

  const previewName = document.getElementById('previewName');
  const previewPrice = document.getElementById('previewPrice');
  const previewUnit = document.getElementById('previewUnit');
  const previewCat = document.getElementById('previewCat');
  const previewImg = document.getElementById('previewImg');

  nameInput.addEventListener('input', () => {
    previewName.textContent = nameInput.value.trim() || 'Fresh Cow Milk';
  });

  priceInput.addEventListener('input', () => {
    previewPrice.textContent = `Rs. ${priceInput.value || '120'}`;
  });

  unitInput.addEventListener('change', () => {
    previewUnit.textContent = `/${unitInput.value}`;
  });

  catSelector.addEventListener('click', (e) => {
    const opt = e.target.closest('.cat-opt');
    if (!opt) return;
    catSelector.querySelectorAll('.cat-opt').forEach(o => o.classList.remove('active'));
    opt.classList.add('active');
    previewCat.textContent = opt.dataset.cat;
  });

  imageInput.addEventListener('change', () => {
    const file = imageInput.files[0];
    if (!file) return;
    uploadText.textContent = file.name;
    const reader = new FileReader();
    reader.onload = (e) => { previewImg.src = e.target.result; };
    reader.readAsDataURL(file);
  });

  document.getElementById('sellBtn').addEventListener('click', () => {
    if (!nameInput.value.trim() || !priceInput.value) {
      alert('Add a product name and price before listing.');
      return;
    }
    alert(`"${nameInput.value}" is ready to list. (Hook this button up to your database to save it for real.)`);
  });
}

/* =========================================================
   Navigation
   ========================================================= */
function goToPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');

  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.nav === pageId);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initNav() {
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      goToPage(el.dataset.nav);
    });
  });
}

/* =========================================================
   Buy page interactions
   ========================================================= */
function initBuyPage() {
  renderBuyFilters();
  renderBuyList();

  document.getElementById('filterContainer').addEventListener('click', (e) => {
    const chip = e.target.closest('.filter-chip');
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    renderBuyFilters();
    renderBuyList();
  });

  document.getElementById('buySearch').addEventListener('input', (e) => {
    buySearchTerm = e.target.value;
    renderBuyList();
  });

  document.getElementById('sortSelect').addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderBuyList();
  });

  const buyList = document.getElementById('buyList');
  document.getElementById('viewGridBtn').addEventListener('click', () => {
    buyList.classList.remove('list-mode');
    document.getElementById('viewGridBtn').classList.add('active');
    document.getElementById('viewListBtn').classList.remove('active');
  });
  document.getElementById('viewListBtn').addEventListener('click', () => {
    buyList.classList.add('list-mode');
    document.getElementById('viewListBtn').classList.add('active');
    document.getElementById('viewGridBtn').classList.remove('active');
  });
}

/* =========================================================
   Home page interactions (search + quick tags jump to Buy)
   ========================================================= */
function initHomePage() {
  document.getElementById('heroSearchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    buySearchTerm = document.getElementById('homeSearch').value;
    goToPage('page-buy');
    document.getElementById('buySearch').value = buySearchTerm;
    renderBuyList();
  });

  document.addEventListener('click', (e) => {
    const quick = e.target.closest('[data-quicksearch]');
    if (!quick) return;
    buySearchTerm = quick.dataset.quicksearch;
    activeFilter = Object.keys(CATEGORY_ICONS).includes(buySearchTerm) ? buySearchTerm : 'All';
    goToPage('page-buy');
    document.getElementById('buySearch').value = activeFilter === buySearchTerm ? '' : buySearchTerm;
    renderBuyFilters();
    renderBuyList();
  });
}

/* =========================================================
   Profile toggles
   ========================================================= */
function initProfilePage() {
  document.getElementById('preferencesMenu').addEventListener('click', (e) => {
    const item = e.target.closest('[data-pref-index]');
    if (!item) return;
    const sw = item.querySelector('.switch');
    if (!sw) return;
    const idx = item.dataset.prefIndex;
    PREFERENCES_MENU[idx].on = !PREFERENCES_MENU[idx].on;
    sw.classList.toggle('on', PREFERENCES_MENU[idx].on);
  });

  document.getElementById('logoutBtn').addEventListener('click', () => {
    alert('Hook this up to your auth flow to actually log the user out.');
  });
}

/* =========================================================
   Mobile nav burger
   ========================================================= */
function initBurger() {
  document.getElementById('navBurger').addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('force-open');
  });
}

/* =========================================================
   Boot
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderHome();
  renderProfile();
  initNav();
  initHomePage();
  initBuyPage();
  initSellForm();
  initProfilePage();
  initBurger();
});