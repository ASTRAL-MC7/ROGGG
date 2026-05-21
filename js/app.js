// ========================
// ROGUE GAMING - MAIN APP
// ========================

let cart = JSON.parse(localStorage.getItem('rg_cart') || '[]');
let currentCat = 'all';
let searchQuery = '';

// ---- LOADER ----
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('fade-out');
    setTimeout(() => loader.style.display = 'none', 600);
  }, 2200);
});

// ---- RENDER PRODUCTS ----
function renderProducts() {
  const all = getProducts();
  let filtered = all;
  if (currentCat !== 'all') filtered = filtered.filter(p => p.category === currentCat);
  if (searchQuery) filtered = filtered.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));

  document.getElementById('productCount').textContent = filtered.length + ' items';
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '';

  if (filtered.length === 0) {
    grid.innerHTML = '<div class="empty-state">No products found.</div>';
    return;
  }

  filtered.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = (i * 0.06) + 's';
    const inCart = cart.find(c => c.id === p.id);
    card.innerHTML = `
      <div class="card-img-wrap">
        ${p.badge ? `<span class="badge badge-${p.badge.toLowerCase()}">${p.badge}</span>` : ''}
        <img src="${p.image}" alt="${p.name}" onerror="this.src='https://placehold.co/400x300/1a1a2e/ff2244?text=ROGUE'"/>
      </div>
      <div class="card-body">
        <span class="card-cat">${p.category}</span>
        <h3 class="card-name">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-footer">
          <span class="card-price">$${p.price.toFixed(2)}</span>
          <button class="add-cart-btn ${inCart ? 'in-cart' : ''}" onclick="addToCart(${p.id})">
            ${inCart ? '✓ ADDED' : '+ CART'}
          </button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ---- CART ----
function addToCart(id) {
  const products = getProducts();
  const product = products.find(p => p.id === id);
  if (!product) return;

  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  renderProducts();
  showCartFlash();
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartUI();
  renderProducts();
  renderCartItems();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart();
  updateCartUI();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem('rg_cart', JSON.stringify(cart));
}

function getTotal() {
  return cart.reduce((s, c) => s + c.price * c.qty, 0);
}

function updateCartUI() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartCountBottom').textContent = count;
  document.getElementById('cartTotal').textContent = '$' + getTotal().toFixed(2);
}

function renderCartItems() {
  const el = document.getElementById('cartItems');
  if (cart.length === 0) {
    el.innerHTML = '<div class="cart-empty">Your cart is empty.</div>';
    return;
  }
  el.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.image}" onerror="this.src='https://placehold.co/60x60/1a1a2e/ff2244?text=R'"/>
      <div class="ci-info">
        <span class="ci-name">${item.name}</span>
        <span class="ci-price">$${item.price.toFixed(2)}</span>
        <div class="ci-qty">
          <button onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeFromCart(${item.id})">✕</button>
    </div>
  `).join('');
  document.getElementById('cartTotal').textContent = '$' + getTotal().toFixed(2);
}

function showCartFlash() {
  const btn = document.getElementById('cartBtn');
  btn.classList.add('flash');
  setTimeout(() => btn.classList.remove('flash'), 400);
}

// ---- CART SIDEBAR ----
function openCart() {
  document.getElementById('cartSidebar').classList.add('open');
  document.getElementById('cartOverlay').classList.add('show');
  renderCartItems();
}

function closeCart() {
  document.getElementById('cartSidebar').classList.remove('open');
  document.getElementById('cartOverlay').classList.remove('show');
}

document.getElementById('cartBtn').addEventListener('click', openCart);
document.getElementById('cartBtnBottom').addEventListener('click', openCart);
document.getElementById('cartClose').addEventListener('click', closeCart);
document.getElementById('cartOverlay').addEventListener('click', closeCart);

// ---- CHECKOUT ----
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return;
  closeCart();
  openCheckout();
});

function openCheckout() {
  const list = document.getElementById('orderSummaryList');
  list.innerHTML = '<div class="order-items">' + cart.map(i => `
    <div class="order-item">
      <span>${i.name} x${i.qty}</span>
      <span>$${(i.price * i.qty).toFixed(2)}</span>
    </div>
  `).join('') + `<div class="order-total-row"><span>Total</span><span>$${getTotal().toFixed(2)}</span></div></div>`;
  document.getElementById('checkoutModal').classList.add('show');
}

document.getElementById('modalClose').addEventListener('click', () => {
  document.getElementById('checkoutModal').classList.remove('show');
});
document.getElementById('checkoutModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) e.currentTarget.classList.remove('show');
});

document.getElementById('placeOrderBtn').addEventListener('click', () => {
  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const address = document.getElementById('custAddress').value.trim();
  const pay = document.querySelector('input[name="pay"]:checked').value;

  if (!name || !phone || !address) {
    alert('Please fill all fields!');
    return;
  }

  const order = {
    id: generateOrderId(),
    date: new Date().toISOString(),
    customer: { name, phone, address },
    payment: pay,
    items: [...cart],
    total: getTotal(),
    status: 'New'
  };

  saveOrder(order);
  document.getElementById('checkoutModal').classList.remove('show');
  document.getElementById('successMsg').textContent = `Order ${order.id} placed! We'll contact you at ${phone}.`;
  document.getElementById('successModal').classList.add('show');
  cart = [];
  saveCart();
  updateCartUI();
  renderProducts();
});

document.getElementById('successOk').addEventListener('click', () => {
  document.getElementById('successModal').classList.remove('show');
});

// ---- CATEGORIES ----
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    currentCat = link.dataset.cat;
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
    document.querySelectorAll('.cat-pill').forEach(p => {
      p.classList.toggle('active', p.dataset.cat === currentCat);
    });
    renderProducts();
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelectorAll('.cat-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    currentCat = pill.dataset.cat;
    document.querySelectorAll('.cat-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    document.querySelectorAll('.nav-link').forEach(l => {
      l.classList.toggle('active', l.dataset.cat === currentCat);
    });
    renderProducts();
  });
});

// ---- SEARCH ----
document.getElementById('searchInput').addEventListener('input', (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

// ---- STICKY HEADER ----
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  header.classList.toggle('scrolled', window.scrollY > 60);
});

// ---- INIT ----
updateCartUI();
renderProducts();
