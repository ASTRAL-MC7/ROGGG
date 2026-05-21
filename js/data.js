// =====================
// ROGUE GAMING - DATA
// =====================

const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Rogue MX Pro Keyboard",
    category: "keyboards",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80",
    badge: "HOT",
    description: "Mechanical TKL keyboard with Cherry MX Red switches. RGB backlit, aluminum frame."
  },
  {
    id: 2,
    name: "Phantom 60% Keyboard",
    category: "keyboards",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80",
    badge: "NEW",
    description: "Compact 60% layout, hot-swappable switches, wireless Bluetooth 5.0."
  },
  {
    id: 3,
    name: "Shadow Strike Mouse",
    category: "mice",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&q=80",
    badge: "HOT",
    description: "25600 DPI optical sensor, ultralight 58g, ambidextrous design."
  },
  {
    id: 4,
    name: "Viper Ultra Mouse",
    category: "mice",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&q=80",
    badge: "",
    description: "16000 DPI, 6 programmable buttons, braided cable."
  },
  {
    id: 5,
    name: "Void Pro Headset",
    category: "headsets",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1612444530582-fc66183b16f0?w=400&q=80",
    badge: "NEW",
    description: "7.1 surround sound, 50mm drivers, noise-cancelling mic, 20hr battery."
  },
  {
    id: 6,
    name: "Eclipse 7.1 Headset",
    category: "headsets",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80",
    badge: "",
    description: "USB 7.1 virtual surround, memory foam cushions, braided cable."
  },
  {
    id: 7,
    name: "Nitro 27\" 165Hz Monitor",
    category: "monitors",
    price: 329.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&q=80",
    badge: "HOT",
    description: "27\" QHD IPS, 165Hz, 1ms response, HDR400, FreeSync Premium."
  },
  {
    id: 8,
    name: "Blade 24\" 240Hz Monitor",
    category: "monitors",
    price: 279.99,
    image: "https://images.unsplash.com/photo-1593640495253-23196b27a87f?w=400&q=80",
    badge: "",
    description: "24\" FHD TN, 240Hz, 0.5ms, competitive esports panel."
  },
  {
    id: 9,
    name: "Throne X Gaming Chair",
    category: "chairs",
    price: 399.99,
    image: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=400&q=80",
    badge: "NEW",
    description: "4D armrests, lumbar support, recline 90-180°, PU leather."
  },
  {
    id: 10,
    name: "Apex Pro Controller",
    category: "controllers",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=400&q=80",
    badge: "",
    description: "Hall effect triggers, USB-C, 30hr battery, cross-platform compatible."
  },
  {
    id: 11,
    name: "Ghost Wireless Mouse",
    category: "mice",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1603732551658-5fabbafa84eb?w=400&q=80",
    badge: "NEW",
    description: "2.4GHz wireless, 70hr battery, 20K DPI HERO sensor."
  },
  {
    id: 12,
    name: "Recon Pro Headset",
    category: "headsets",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&q=80",
    badge: "",
    description: "Stereo gaming headset, flexible boom mic, works on all platforms."
  }
];

// Storage helpers
function getProducts() {
  const stored = localStorage.getItem('rg_products');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('rg_products', JSON.stringify(DEFAULT_PRODUCTS));
  return DEFAULT_PRODUCTS;
}

function saveProducts(products) {
  localStorage.setItem('rg_products', JSON.stringify(products));
}

function getOrders() {
  const stored = localStorage.getItem('rg_orders');
  return stored ? JSON.parse(stored) : [];
}

function saveOrder(order) {
  const orders = getOrders();
  orders.unshift(order);
  localStorage.setItem('rg_orders', JSON.stringify(orders));
}

function generateOrderId() {
  return 'RG-' + Date.now().toString(36).toUpperCase();
}
