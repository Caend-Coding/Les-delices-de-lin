/* =========================================================
   Les Délices de Lin — storefront logic
   ========================================================= */

/* ------- EDIT ME: bakery contact details -------
   Orders are sent to these. whatsapp must be digits only,
   with country code (Mauritius = 230). */
const CONFIG = {
  whatsapp: "23052500000",            // TODO: replace with the real WhatsApp number
  email: "hello@lesdelicesdelin.mu",  // TODO: replace with the real email
  currency: "$",
};

/* ------- Product artwork (rustic SVG illustrations) ------- */
const ART = {
  matcha: `<svg viewBox="0 0 120 120"><path d="M60 8c15 0 29 5 38 15s14 22 13 37c-1 16-8 28-19 37s-24 13-35 12-24-6-33-16S9 69 10 55 18 28 28 19 45 8 60 8z" fill="#9dba8b"/><rect x="36" y="34" width="14" height="12" rx="4" fill="#fff6e8" transform="rotate(-12 43 40)"/><rect x="68" y="30" width="12" height="11" rx="4" fill="#fff6e8" transform="rotate(15 74 35)"/><rect x="52" y="58" width="15" height="12" rx="4" fill="#fff6e8" transform="rotate(-6 59 64)"/><rect x="76" y="66" width="12" height="10" rx="4" fill="#fff6e8" transform="rotate(20 82 71)"/><rect x="30" y="66" width="11" height="10" rx="4" fill="#fff6e8" transform="rotate(8 35 71)"/><circle cx="58" cy="26" r="2.2" fill="#7d9c6d"/><circle cx="82" cy="50" r="2.2" fill="#7d9c6d"/><circle cx="44" cy="52" r="2" fill="#7d9c6d"/><circle cx="64" cy="84" r="2.2" fill="#7d9c6d"/></svg>`,

  sugar: `<svg viewBox="0 0 120 120"><path d="M60 6l13 27 30 4-22 21 6 30-27-15-27 15 6-30L17 37l30-4z" fill="#e8c87e"/><path d="M60 16l10 21 23 3-17 16 4 23-20-11-20 11 4-23-17-16 23-3z" fill="none" stroke="#fff6e8" stroke-width="4" stroke-linejoin="round"/><circle cx="60" cy="55" r="3" fill="#b5533c"/><circle cx="47" cy="47" r="2.4" fill="#7d9c6d"/><circle cx="73" cy="47" r="2.4" fill="#b5533c"/><circle cx="52" cy="68" r="2.4" fill="#b5533c"/><circle cx="68" cy="68" r="2.4" fill="#7d9c6d"/></svg>`,

  choc: `<svg viewBox="0 0 120 120"><path d="M60 8c16 0 30 6 39 17s12 24 10 38-10 25-21 32-25 10-38 6-23-13-29-25-7-27 0-40S44 8 60 8z" fill="#d2a25c"/><circle cx="44" cy="42" r="7" fill="#4a3020"/><circle cx="72" cy="36" r="6" fill="#4a3020"/><circle cx="62" cy="62" r="7" fill="#4a3020"/><circle cx="38" cy="68" r="5.5" fill="#4a3020"/><circle cx="82" cy="62" r="5.5" fill="#4a3020"/><circle cx="56" cy="88" r="5" fill="#4a3020"/></svg>`,

  trio: `<svg viewBox="0 0 160 120"><path d="M45 30c10 0 19 3.5 25 10s9 15 8 25c-1 10-5.5 18-13 24s-16 8-24 7-16-4-22-11-8-15-7-24 5-15 12-21 12-10 21-10z" fill="#9dba8b"/><rect x="30" y="52" width="10" height="9" rx="3" fill="#fff6e8" transform="rotate(-10 35 56)"/><rect x="50" y="46" width="9" height="8" rx="3" fill="#fff6e8" transform="rotate(12 54 50)"/><rect x="42" y="70" width="10" height="9" rx="3" fill="#fff6e8"/><path d="M115 28c11 0 21 4 27 12s8 17 7 26-7 17-14 22-17 7-26 4-16-9-20-17-5-19 0-28 15-19 26-19z" fill="#d2a25c"/><circle cx="104" cy="52" r="5" fill="#4a3020"/><circle cx="124" cy="46" r="4.4" fill="#4a3020"/><circle cx="118" cy="68" r="5" fill="#4a3020"/><circle cx="100" cy="72" r="4" fill="#4a3020"/><path d="M80 18l8 17 19 2.5-14 13 4 19-17-9.5L63 69l4-19-14-13 19-2.5z" fill="#e8c87e"/><path d="M80 26l6 12.5 13.5 1.8-10 9.4 2.4 13.6L80 57l-11.9 6.3 2.4-13.6-10-9.4 13.5-1.8z" fill="none" stroke="#fff6e8" stroke-width="3" stroke-linejoin="round"/></svg>`,

  banana: `<svg viewBox="0 0 160 120"><path d="M25 95V60c0-6 4-10 10-10h90c6 0 10 4 10 10v35z" fill="#a9793f"/><path d="M25 62c0-14 12-24 27-22 5-9 17-14 28-11 11-3 23 2 28 11 15-2 27 8 27 22 0 6-5 10-11 10H36c-6 0-11-4-11-10z" fill="#c99a5b"/><ellipse cx="60" cy="72" rx="7" ry="5" fill="#8a5a2b" opacity=".55"/><ellipse cx="95" cy="80" rx="6" ry="4.4" fill="#8a5a2b" opacity=".55"/><ellipse cx="120" cy="68" rx="5" ry="4" fill="#8a5a2b" opacity=".55"/><ellipse cx="42" cy="84" rx="5" ry="4" fill="#8a5a2b" opacity=".55"/></svg>`,

  carrot: `<svg viewBox="0 0 160 120"><rect x="25" y="55" width="110" height="45" rx="6" fill="#b98a54"/><rect x="25" y="48" width="110" height="16" rx="7" fill="#f3e5cd"/><rect x="25" y="72" width="110" height="9" fill="#f3e5cd"/><g transform="translate(80 30)"><path d="M-8 4L0 26 8 4c0-6-16-6-16 0z" fill="#d97742"/><path d="M-6 2C-9-6-4-10 0-12c4 2 9 6 6 14" fill="none" stroke="#7d9c6d" stroke-width="4" stroke-linecap="round"/></g><circle cx="45" cy="42" r="4" fill="#fff6e8"/><circle cx="115" cy="42" r="4" fill="#fff6e8"/></svg>`,

  lemon: `<svg viewBox="0 0 160 120"><path d="M30 96V56c0-6 4-10 10-10h80c6 0 10 4 10 10v40z" fill="#dcbd6b"/><path d="M30 58c0-12 10-20 24-19 4-8 15-12 26-10 11-2 22 2 26 10 14-1 24 7 24 19 0 5-4 9-10 9H40c-6 0-10-4-10-9z" fill="#e9d391"/><path d="M34 62c14 6 26-4 40 2s26-2 40 2 16 0 16 0" fill="none" stroke="#fff6e8" stroke-width="6" stroke-linecap="round"/><circle cx="128" cy="34" r="14" fill="#e3c65c"/><path d="M128 24v20M118 34h20M121 27l14 14M135 27l-14 14" stroke="#f7f1e4" stroke-width="2"/></svg>`,

  brownie: `<svg viewBox="0 0 160 120"><rect x="30" y="62" width="100" height="34" rx="5" fill="#3f2a1d"/><rect x="30" y="56" width="100" height="14" rx="5" fill="#57392a"/><rect x="42" y="34" width="76" height="30" rx="5" fill="#4a3020"/><rect x="42" y="30" width="76" height="12" rx="5" fill="#63432f"/><circle cx="58" cy="34" r="3" fill="#2c1d12"/><circle cx="80" cy="32" r="3" fill="#2c1d12"/><circle cx="102" cy="34" r="3" fill="#2c1d12"/><circle cx="52" cy="60" r="3" fill="#2c1d12"/><circle cx="112" cy="62" r="3" fill="#2c1d12"/><path d="M50 26c8-3 52-3 60 0" stroke="#f3e5cd" stroke-width="3" stroke-linecap="round" fill="none" opacity=".8"/></svg>`,

  cinnamon: `<svg viewBox="0 0 160 120"><ellipse cx="80" cy="66" rx="46" ry="40" fill="#c99a5b"/><path d="M80 66m-34 0a34 34 0 0 1 68 0" fill="none"/><path d="M46 66c0-19 15-34 34-34s34 15 34 34-15 30-34 30-34-11-34-30z" fill="#d8ab6c"/><path d="M80 40c14 0 24 11 24 24s-10 22-24 22-24-9-24-22 10-24 24-24zm0 12c8 0 13 5 13 12s-5 10-13 10-13-3-13-10 5-12 13-12zm0 9c3 0 4 1 4 3s-1 3-4 3-4-1-4-3 1-3 4-3z" fill="#8a5a2b" opacity=".5"/><path d="M52 52c10 8 46 8 56 0M50 72c12 9 48 9 60 0" stroke="#fff6e8" stroke-width="5" stroke-linecap="round" fill="none" opacity=".9"/></svg>`,
};

/* ------- Product catalogue ------- */
const PRODUCTS = [
  {
    id: "matcha",
    section: "cookies",
    name: "Matcha & White Choc",
    desc: "Earthy Japanese matcha dough studded with creamy white chocolate chunks. Our green-hearted favourite.",
    art: "matcha",
    badge: "best seller",
    sizes: [
      { label: "Box of 6", price: 18 },
      { label: "Box of 12", price: 30 },
    ],
  },
  {
    id: "sugar",
    section: "cookies",
    name: "Christmas Sugar Cookies",
    desc: "Buttery sugar cookies cut into stars, trees and baubles, hand-iced one by one. Festive and gift-ready.",
    art: "sugar",
    badge: "festive",
    badgeClass: "badge-festive",
    sizes: [
      { label: "Box of 6", price: 12 },
      { label: "Box of 12", price: 20 },
    ],
  },
  {
    id: "choc",
    section: "cookies",
    name: "Classic Chocolate Chip",
    desc: "Golden edges, soft middles and generous pools of dark chocolate. The one everyone asks for.",
    art: "choc",
    sizes: [
      { label: "Box of 6", price: 18 },
      { label: "Box of 12", price: 30 },
    ],
  },
  {
    id: "trio",
    section: "cookies",
    name: "The Sharing Trio",
    desc: "Can't choose? Four of each flavour in one big kraft box — made for passing around the table.",
    art: "trio",
    badge: "made to share",
    sizes: [{ label: "Box of 12 (4 × 3 flavours)", price: 28 }],
  },
  {
    id: "banana",
    section: "cakes",
    name: "Banana Bread Loaf",
    desc: "Extra-ripe bananas, brown butter and a whisper of cinnamon. Perfect toasted with your morning coffee.",
    art: "banana",
    sizes: [{ label: "Whole loaf", price: 25 }],
  },
  {
    id: "carrot",
    section: "cakes",
    name: "Carrot & Walnut Cake",
    desc: "Spiced carrot sponge layered with tangy cream-cheese frosting and toasted walnuts.",
    art: "carrot",
    badge: "weekend treat",
    sizes: [{ label: "Whole cake (8 slices)", price: 25 }],
  },
  {
    id: "lemon",
    section: "cakes",
    name: "Lemon Drizzle Loaf",
    desc: "Bright, zesty and soaked in lemon syrup while still warm. Sunshine in loaf form.",
    art: "lemon",
    sizes: [{ label: "Whole loaf", price: 25 }],
  },
  {
    id: "brownie",
    section: "cakes",
    name: "Fudgy Brownie Box",
    desc: "Deep, dark and unapologetically gooey squares with a crackly top. Nine generous pieces.",
    art: "brownie",
    sizes: [{ label: "Box of 9", price: 24 }],
  },
  {
    id: "cinnamon",
    section: "cakes",
    name: "Cinnamon Rolls",
    desc: "Pillowy swirls of cinnamon sugar with a vanilla glaze, baked the morning you collect them.",
    art: "cinnamon",
    sizes: [{ label: "Box of 6", price: 25 }],
  },
];

/* ------- helpers ------- */
const $ = (sel) => document.querySelector(sel);
const money = (n) => `${CONFIG.currency} ${n.toLocaleString("en-US")}`;
const findProduct = (id) => PRODUCTS.find((p) => p.id === id);

/* ------- render product cards ------- */
function renderProducts() {
  const grids = { cookies: $("#cookieGrid"), cakes: $("#cakeGrid") };

  PRODUCTS.forEach((p) => {
    const card = document.createElement("article");
    card.className = "product-card";

    const sizeControl =
      p.sizes.length > 1
        ? `<select class="product-size" aria-label="Box size for ${p.name}">
            ${p.sizes.map((s, i) => `<option value="${i}">${s.label}</option>`).join("")}
          </select>`
        : `<span class="product-size">${p.sizes[0].label}</span>`;

    card.innerHTML = `
      ${p.badge ? `<span class="product-badge ${p.badgeClass || ""}">${p.badge}</span>` : ""}
      <div class="product-art">${ART[p.art]}</div>
      <h3>${p.name}</h3>
      <p class="product-desc">${p.desc}</p>
      <div class="product-row">
        ${sizeControl}
        <span class="product-price" data-price>${money(p.sizes[0].price)}</span>
      </div>
      <button class="add-btn" data-add>Add to basket</button>
    `;

    const select = card.querySelector("select");
    const priceEl = card.querySelector("[data-price]");
    if (select) {
      select.addEventListener("change", () => {
        priceEl.textContent = money(p.sizes[select.value].price);
      });
    }

    card.querySelector("[data-add]").addEventListener("click", (e) => {
      const sizeIndex = select ? Number(select.value) : 0;
      addToCart(p.id, sizeIndex);
      const btn = e.currentTarget;
      btn.textContent = "Added ♥";
      btn.classList.add("added");
      setTimeout(() => {
        btn.textContent = "Add to basket";
        btn.classList.remove("added");
      }, 1200);
    });

    grids[p.section].appendChild(card);
  });
}

/* ------- cart state ------- */
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("ldl-cart")) || [];
} catch (_) {
  cart = [];
}
// drop anything that no longer matches the catalogue
cart = cart.filter((i) => findProduct(i.id)?.sizes[i.sizeIndex]);

function saveCart() {
  localStorage.setItem("ldl-cart", JSON.stringify(cart));
}

function addToCart(id, sizeIndex) {
  const existing = cart.find((i) => i.id === id && i.sizeIndex === sizeIndex);
  if (existing) existing.qty += 1;
  else cart.push({ id, sizeIndex, qty: 1 });
  saveCart();
  updateCartUI();
  showToast("Added to your basket ♥");
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function cartTotal() {
  return cart.reduce((sum, i) => sum + findProduct(i.id).sizes[i.sizeIndex].price * i.qty, 0);
}

function updateCartUI() {
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const countEl = $("#cartCount");
  countEl.hidden = count === 0;
  countEl.textContent = count;

  const wrap = $("#drawerItems");
  if (cart.length === 0) {
    wrap.innerHTML = `<p class="drawer-empty">Your basket is empty…<br>it dreams of cookies 🍪</p>`;
  } else {
    wrap.innerHTML = "";
    cart.forEach((item, index) => {
      const p = findProduct(item.id);
      const size = p.sizes[item.sizeIndex];
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div class="cart-item-art">${ART[p.art]}</div>
        <div class="cart-item-info">
          <strong>${p.name}</strong>
          <span>${size.label}</span>
          <div class="qty-controls">
            <button data-minus aria-label="One less">−</button>
            <span class="qty">${item.qty}</span>
            <button data-plus aria-label="One more">+</button>
          </div>
        </div>
        <span class="cart-item-price">${money(size.price * item.qty)}</span>
        <button class="item-remove" data-remove aria-label="Remove ${p.name}">✕</button>
      `;
      row.querySelector("[data-minus]").addEventListener("click", () => changeQty(index, -1));
      row.querySelector("[data-plus]").addEventListener("click", () => changeQty(index, 1));
      row.querySelector("[data-remove]").addEventListener("click", () => changeQty(index, -item.qty));
      wrap.appendChild(row);
    });
  }

  $("#drawerTotal").textContent = money(cartTotal());
  $("#checkoutBtn").disabled = cart.length === 0;
}

/* ------- drawer / modal / toast ------- */
function openDrawer() {
  $("#cartDrawer").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
  $("#drawerOverlay").hidden = false;
}
function closeDrawer() {
  $("#cartDrawer").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
  $("#drawerOverlay").hidden = true;
}

let toastTimer;
function showToast(msg) {
  const toast = $("#toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* ------- checkout ------- */
function buildOrderMessage(form) {
  const data = new FormData(form);
  const lines = cart.map((i) => {
    const p = findProduct(i.id);
    const s = p.sizes[i.sizeIndex];
    return `• ${i.qty} × ${p.name} (${s.label}) — ${money(s.price * i.qty)}`;
  });

  return [
    "🍪 New order — Les Délices de Lin",
    "",
    ...lines,
    "",
    `Total: ${money(cartTotal())}`,
    "",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Method: ${data.get("method")}`,
    data.get("date") ? `Needed by: ${data.get("date")}` : null,
    data.get("notes") ? `Notes: ${data.get("notes")}` : null,
  ]
    .filter((l) => l !== null)
    .join("\n");
}

function setupCheckout() {
  const modal = $("#checkoutModal");
  const form = $("#checkoutForm");
  let sendVia = "whatsapp";

  $("#checkoutBtn").addEventListener("click", () => {
    if (cart.length === 0) return;
    modal.hidden = false;
  });
  $("#modalClose").addEventListener("click", () => (modal.hidden = true));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.hidden = true;
  });

  form.querySelectorAll("[data-send]").forEach((btn) =>
    btn.addEventListener("click", () => (sendVia = btn.dataset.send))
  );

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = buildOrderMessage(form);

    if (sendVia === "whatsapp") {
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    } else {
      window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(
        "Order — Les Délices de Lin"
      )}&body=${encodeURIComponent(msg)}`;
    }

    modal.hidden = true;
    closeDrawer();
    showToast("Order sent — we'll confirm soon! 💛");
    cart = [];
    saveCart();
    updateCartUI();
    form.reset();
  });
}

/* ------- unboxing animation ------- */
function setupUnboxing() {
  const scene = $("#unboxScene");
  const btn = $("#unboxBtn");
  let opened = false;

  const setLabel = () => {
    btn.textContent = scene.classList.contains("open") ? "Close the box" : "Open the box ♥";
  };

  const toggle = () => {
    scene.classList.toggle("open");
    setLabel();
  };

  btn.addEventListener("click", toggle);
  scene.addEventListener("click", () => {
    if (!scene.classList.contains("open")) toggle();
  });

  // auto-open once when the hero scrolls into view
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !opened) {
          opened = true;
          setTimeout(() => {
            scene.classList.add("open");
            setLabel();
          }, 900);
          observer.disconnect();
        }
      });
    },
    { threshold: 0.5 }
  );
  observer.observe(scene);
}

/* ------- init ------- */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartUI();
  setupCheckout();
  setupUnboxing();

  $("#cartBtn").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  $("#drawerOverlay").addEventListener("click", closeDrawer);

  // footer contact links
  $("#footerWhatsapp").href = `https://wa.me/${CONFIG.whatsapp}`;
  $("#footerEmail").href = `mailto:${CONFIG.email}`;

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDrawer();
      $("#checkoutModal").hidden = true;
    }
  });
});
