# 🎮 ROGUE GAMING — SETUP & INSTRUCTIONS

## Quick Start

### Option 1: Open Locally (Instant)
1. Extract the ZIP file
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge)
3. That's it — no server needed!

---

## 🏪 USER / STORE PANEL

**URL:** `index.html` (or your GitHub Pages URL)

### Features:
- Browse all gaming gear by category
- Search products in real-time
- Add items to cart (quantities adjustable)
- Checkout with name, phone, address, and payment method
- Orders are saved and sent to Admin panel

---

## ⚙️ ADMIN PANEL

**URL:** `admin/index.html` (or `yourdomain.com/admin/index.html`)

**Password:** `musoxonn`

### Admin Features:

#### 📦 Products Tab
- View all products in a grid
- Click **✏ EDIT** to edit any product
- Click **✕** to delete a product

#### ➕ Add Product Tab
- Fill in: Name, Category, Price, Badge, Description, Image URL
- Preview image in real time before saving
- Click **SAVE PRODUCT**
- To edit: click EDIT on any product card → it fills this form → SAVE

#### 🛒 Orders Tab
- See all incoming orders with customer info
- Click any order to expand details
- Change status: **New → Processing → Done / Cancelled**
- Delete individual orders or **Clear All**
- Badge shows count of new orders

---

## 🚀 GitHub Pages Deployment

1. Create a GitHub repository (e.g. `rogue-gaming`)
2. Upload all files keeping folder structure:
   ```
   index.html
   css/style.css
   js/data.js
   js/app.js
   admin/index.html
   admin/admin.css
   admin/admin.js
   ```
3. Go to **Settings → Pages → Deploy from branch → main → / (root)**
4. Your store: `https://yourusername.github.io/rogue-gaming/`
5. Admin: `https://yourusername.github.io/rogue-gaming/admin/`

---

## 📝 Notes

- All data (products, cart, orders) is stored in **browser localStorage**
- No backend or database needed
- Admin session is kept until you click Logout or close browser
- Default products load on first visit; you can edit/delete them freely

---

## 🎨 Tech Used
- HTML5 / CSS3 / Vanilla JavaScript
- Google Fonts: Bebas Neue, Rajdhani, Share Tech Mono
- localStorage for data persistence

---

*Rogue Gaming © 2025*
