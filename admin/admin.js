// ========================
// ROGUE GAMING - ADMIN JS
// ========================

const ADMIN_PASSWORD = 'musoxonn';

// ---- AUTH ----
function doLogin() {
  const pass = document.getElementById('loginPass').value;
  const err = document.getElementById('loginErr');
  if (pass === ADMIN_PASSWORD) {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'flex';
    sessionStorage.setItem('rg_admin', '1');
    initAdmin();
  } else {
    err.textContent = 'Wrong password. Try again.';
    err.style.animation = 'none';
    setTimeout(() => err.style.animation = '', 10);
    document.getElementById('loginPass').value = '';
  }
}

function doLogout() {
  sessionStorage.removeItem('rg_admin');
  document.getElementById('adminPanel').style.display = 'none';
  document.getElementById('loginScreen').style.display = 'flex';
  document.getElementById('loginPass').value = '';
}

// Auto-login if session exists
window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('rg_admin') === '1') {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminPanel').style.display = 'flex';
    initAdmin();
  }
  document.getElementById('loginPass').addEventListener('keydown', e => {
    if (e.key === 'Enter') doLogin();
  });
});

// ---- TABS ----
function switchTab(tabId) {
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.snav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('tab-' + tabId).classList.add('active');
  document.querySelector(`[data-tab="${tabId}"]`).classList.add('active');

  if (tabId === 'products') renderAdminProducts();
  if (tabId === 'orders') renderOrders();
  if (tabId === 'add') {
    // reset to add mode if coming fresh
    if (!document.getElementById('editId').value) {
      clearForm();
    }
  }
}

document.querySelectorAll('.snav-item').forEach(item => {
  item.addEventListener('click', () => switchTab(item.dataset.tab));
});

// ---- INIT ----
function initAdmin() {
  renderAdminProducts();
  updateOrdersBadge();
  // Image URL live preview
  document.getElementById('pImage').addEventListener('input', updateImgPreview);
}

function updateImgPreview() {
  const url = document.getElementById('pImage').value.trim();
  const img = document.getElementById('imgPreview');
  const ph = document.getElementById('imgPlaceholder');
  if (url) {
    img.src = url;
    img.style.display = 'block';
    ph.style.display = 'none';
    img.onerror = () => { img.style.display = 'none'; ph.style.display = 'block'; };
  } else {
    img.style.display = 'none';
    ph.style.display = 'block';
  }
}

// ---- RENDER PRODUCTS ----
function renderAdminProducts() {
  const products = getProducts();
  const grid = document.getElementById('adminProductGrid');
  if (products.length === 0) {
    grid.innerHTML = '<div style="color:var(--gray);padding:40px;grid-column:1/-1">No products yet. Add one!</div>';
    return;
  }
  grid.innerHTML = products.map(p => `
    <div class="admin-product-card">
      <img class="apc-img" src="${p.image}" alt="${p.name}"
           onerror="this.src='https://placehold.co/400x160/1a1a2e/ff2244?text=ROGUE'"/>
      <div class="apc-body">
        <span class="apc-cat">${p.category} ${p.badge ? '· ' + p.badge : ''}</span>
        <div class="apc-name">${p.name}</div>
        <div class="apc-price">$${p.price.toFixed(2)}</div>
        <div class="apc-actions">
          <button class="edit-btn" onclick="editProduct(${p.id})">✏ EDIT</button>
          <button class="del-btn" onclick="deleteProduct(${p.id})">✕</button>
        </div>
      </div>
    </div>
  `).join('');
}

// ---- ADD / EDIT / DELETE ----
function saveProduct() {
  const name = document.getElementById('pName').value.trim();
  const cat  = document.getElementById('pCat').value;
  const price = parseFloat(document.getElementById('pPrice').value);
  const badge = document.getElementById('pBadge').value;
  const desc  = document.getElementById('pDesc').value.trim();
  const image = document.getElementById('pImage').value.trim();
  const editId = document.getElementById('editId').value;

  if (!name || !cat || isNaN(price) || !desc) {
    alert('Please fill all required fields!');
    return;
  }

  const products = getProducts();

  if (editId) {
    // Update existing
    const idx = products.findIndex(p => p.id === parseInt(editId));
    if (idx !== -1) {
      products[idx] = {
        ...products[idx],
        name, category: cat, price, badge,
        description: desc,
        image: image || products[idx].image
      };
    }
  } else {
    // New product
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push({
      id: newId,
      name,
      category: cat,
      price,
      badge,
      description: desc,
      image: image || 'https://placehold.co/400x300/1a1a2e/ff2244?text=ROGUE'
    });
  }

  saveProducts(products);
  clearForm();
  switchTab('products');
  showToast(editId ? 'Product updated!' : 'Product added!');
}

function editProduct(id) {
  const products = getProducts();
  const p = products.find(x => x.id === id);
  if (!p) return;

  document.getElementById('editId').value = p.id;
  document.getElementById('pName').value = p.name;
  document.getElementById('pCat').value = p.category;
  document.getElementById('pPrice').value = p.price;
  document.getElementById('pBadge').value = p.badge || '';
  document.getElementById('pDesc').value = p.description;
  document.getElementById('pImage').value = p.image || '';
  document.getElementById('addTabTitle').textContent = 'EDIT PRODUCT';
  updateImgPreview();
  switchTab('add');
}

function deleteProduct(id) {
  if (!confirm('Delete this product?')) return;
  const products = getProducts().filter(p => p.id !== id);
  saveProducts(products);
  renderAdminProducts();
  showToast('Product deleted.');
}

function clearForm() {
  document.getElementById('editId').value = '';
  document.getElementById('pName').value = '';
  document.getElementById('pCat').value = 'keyboards';
  document.getElementById('pPrice').value = '';
  document.getElementById('pBadge').value = '';
  document.getElementById('pDesc').value = '';
  document.getElementById('pImage').value = '';
  document.getElementById('addTabTitle').textContent = 'ADD PRODUCT';
  document.getElementById('imgPreview').style.display = 'none';
  document.getElementById('imgPlaceholder').style.display = 'block';
}

// ---- ORDERS ----
function updateOrdersBadge() {
  const orders = getOrders();
  const newCount = orders.filter(o => o.status === 'New').length;
  document.getElementById('ordBadge').textContent = newCount;
}

function renderOrders() {
  const orders = getOrders();
  const container = document.getElementById('ordersList');
  document.getElementById('ordersTotal').textContent =
    orders.length + ' total, $' + orders.reduce((s,o) => s + o.total, 0).toFixed(2) + ' revenue';

  if (orders.length === 0) {
    container.innerHTML = '<div class="no-orders">No orders yet. They will appear here when customers checkout.</div>';
    return;
  }

  container.innerHTML = orders.map(order => {
    const statusClass = {
      'New': 'status-new',
      'Processing': 'status-processing',
      'Done': 'status-done',
      'Cancelled': 'status-cancelled'
    }[order.status] || 'status-new';

    return `
    <div class="order-card" id="oc-${order.id}">
      <div class="order-card-header" onclick="toggleOrder('${order.id}')">
        <span class="order-id">${order.id}</span>
        <div class="order-meta">
          <span class="order-date">${new Date(order.date).toLocaleString()}</span>
          <span class="order-status ${statusClass}">${order.status}</span>
          <span class="order-total-hdr">$${order.total.toFixed(2)}</span>
        </div>
      </div>
      <div class="order-card-body" id="ob-${order.id}">
        <div class="order-info-grid">
          <div class="info-block">
            <label>Customer</label>
            <span>${order.customer.name}</span>
          </div>
          <div class="info-block">
            <label>Phone</label>
            <span>${order.customer.phone}</span>
          </div>
          <div class="info-block">
            <label>Address</label>
            <span>${order.customer.address}</span>
          </div>
          <div class="info-block">
            <label>Payment</label>
            <span>${order.payment}</span>
          </div>
        </div>
        <div class="order-items-list">
          ${order.items.map(i => `
            <div class="order-item-row">
              <span class="oi-name">${i.name}</span>
              <span class="oi-qty">x${i.qty}</span>
              <span class="oi-price">$${(i.price * i.qty).toFixed(2)}</span>
            </div>
          `).join('')}
          <div class="order-item-row" style="font-family:var(--font-display);font-size:16px;padding-top:10px">
            <span>TOTAL</span><span></span><span style="color:var(--red)">$${order.total.toFixed(2)}</span>
          </div>
        </div>
        <div class="order-actions">
          <button class="status-btn btn-process" onclick="setStatus('${order.id}','Processing')">Mark Processing</button>
          <button class="status-btn btn-done" onclick="setStatus('${order.id}','Done')">Mark Done</button>
          <button class="status-btn btn-cancel" onclick="setStatus('${order.id}','Cancelled')">Cancel</button>
          <button class="status-btn btn-del-order" onclick="deleteOrder('${order.id}')">🗑 Delete</button>
        </div>
      </div>
    </div>
  `;
  }).join('');

  updateOrdersBadge();
}

function toggleOrder(id) {
  const body = document.getElementById('ob-' + id);
  body.classList.toggle('open');
}

function setStatus(id, status) {
  const orders = getOrders();
  const order = orders.find(o => o.id === id);
  if (order) {
    order.status = status;
    localStorage.setItem('rg_orders', JSON.stringify(orders));
    renderOrders();
  }
}

function deleteOrder(id) {
  if (!confirm('Delete this order?')) return;
  const orders = getOrders().filter(o => o.id !== id);
  localStorage.setItem('rg_orders', JSON.stringify(orders));
  renderOrders();
}

function clearAllOrders() {
  if (!confirm('Clear ALL orders? This cannot be undone!')) return;
  localStorage.setItem('rg_orders', JSON.stringify([]));
  renderOrders();
  showToast('All orders cleared.');
}

// ---- TOAST ----
function showToast(msg) {
  let t = document.getElementById('rg-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'rg-toast';
    t.style.cssText = `
      position:fixed;bottom:30px;right:30px;z-index:9999;
      background:var(--dark2);border:1px solid var(--red);
      color:var(--white);font-family:var(--font-mono);
      font-size:14px;padding:14px 24px;border-radius:8px;
      box-shadow:0 8px 30px rgba(0,0,0,0.5);
      transform:translateY(20px);opacity:0;
      transition:all 0.3s;
    `;
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.transform = 'translateY(0)';
  t.style.opacity = '1';
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.style.transform = 'translateY(20px)';
    t.style.opacity = '0';
  }, 2500);
}
