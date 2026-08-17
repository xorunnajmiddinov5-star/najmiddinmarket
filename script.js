/* ===== NAJMIDDIN MARKET — demo mantiq (backendsiz, localStorage) ===== */

// ---- Demo hisoblar ----
const ADMIN_LOGIN = "admin";
const ADMIN_PASS = "admin123";

// ---- Kategoriyalar (tartib va sarlavhalar) ----
const CATEGORIES = [
  { key: "oziq-ovqat", label: "🥫 Oziq-ovqat" },
  { key: "shirinliklar", label: "🍫 Shirinliklar" },
  { key: "ichimliklar", label: "🥤 Ichimliklar" },
  { key: "uy-rozgor", label: "🧼 Uy-ro'zg'or" },
];

// ---- Wikimedia Commons'dagi haqiqiy fotosuratlar uchun yordamchi ----
// Har bir mahsulot uchun Commons'dagi ochiq litsenziyali (CC/PD) haqiqiy
// fotosurat ishlatiladi. Special:FilePath doimiy, to'g'ridan-to'g'ri
// ishlaydigan (hotlink) URL beradi.
function commonsImg(filename, width = 600) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=${width}`;
}

// ---- Boshlang'ich mahsulotlar (supermarket assortimenti) ----
// SEED versiyasi o'zgarganda (SEED_VERSION), localStorage'dagi eski
// demo mahsulotlar (quloqchin, krossovka, termos va h.k.) avtomatik yangilanadi.
const SEED_VERSION = "3";
const SEED_PRODUCTS = [
  // 🥫 OZIQ-OVQAT
  { id: "p1", name: "Paxta yog'i", price: 25000, desc: "1 litr, tabiiy paxta yog'i", image: commonsImg("Cottonseedoil.jpg"), category: "oziq-ovqat" },
  { id: "p2", name: "Kungaboqar yog'i", price: 22000, desc: "1 litr, filtrlangan", image: commonsImg("Bottle 1 liter Sunflower refined oil.jpg"), category: "oziq-ovqat" },
  { id: "p3", name: "Un", price: 8000, desc: "1 kg, oliy nav", image: commonsImg("Sack of King Arthur all purpose flour.jpg"), category: "oziq-ovqat" },
  { id: "p4", name: "Shakar", price: 14000, desc: "1 kg, tozalangan", image: commonsImg("Sugar, Downpatrick, September 2010.JPG"), category: "oziq-ovqat" },
  { id: "p5", name: "Guruch", price: 18000, desc: "1 kg, laser tozalangan", image: commonsImg("White, Brown, Red & Wild rice.jpg"), category: "oziq-ovqat" },
  { id: "p6", name: "Makaron", price: 7000, desc: "500 g, durum bug'doyidan", image: commonsImg("A Two box of Pasta on the On Hing Noodle Shop in Tuen Mun.jpg"), category: "oziq-ovqat" },
  { id: "p7", name: "Choy", price: 12000, desc: "100 g, qora choy", image: commonsImg("Green tea box with leaf.jpg"), category: "oziq-ovqat" },
  { id: "p8", name: "Tuz", price: 3000, desc: "1 kg, osh tuzi", image: commonsImg("Table salt with salt shaker V1.jpg"), category: "oziq-ovqat" },
  { id: "p9", name: "Sut", price: 12000, desc: "1 litr, pasterizatsiyalangan", image: commonsImg("22-07-2017 Carton of UHT Milk of Matinal brand.JPG"), category: "oziq-ovqat" },
  { id: "p10", name: "Qatiq", price: 9000, desc: "1 dona, tabiiy", image: commonsImg("Fresh greek yoghurt.jpg"), category: "oziq-ovqat" },
  { id: "p11", name: "Tuxum", price: 15000, desc: "10 dona", image: commonsImg("A Still life with box of eggs.jpg"), category: "oziq-ovqat" },
  { id: "p12", name: "Non", price: 4000, desc: "1 dona, yangi pishirilgan", image: commonsImg("Loaf of bread please.jpg"), category: "oziq-ovqat" },

  // 🍫 SHIRINLIKLAR
  { id: "p13", name: "Shokolad", price: 10000, desc: "1 dona, sutli shokolad", image: commonsImg("2019-11-28 14 28 05 An unwrapped bar of Gertrude Hawk Chocolates Milk Chocolate Caramel in the Parkway Village section of Ewing Township, Mercer County, New Jersey.jpg"), category: "shirinliklar" },
  { id: "p14", name: "Pechenye", price: 12000, desc: "1 dona, shirin pechenye", image: commonsImg("Boxes of Kjeldsens Butter Cookies.JPG"), category: "shirinliklar" },
  { id: "p15", name: "Konfet", price: 35000, desc: "1 kg, assorti konfet", image: commonsImg("Assorted candies (26151653369).jpg"), category: "shirinliklar" },

  // 🥤 ICHIMLIKLAR
  { id: "p16", name: "Mineral suv", price: 5000, desc: "1.5 litr, gazsiz", image: commonsImg("HK Yau Ma Tei Nathan Road AS Watsons distilled water green plastic bottles Logistics morning Feb-2014.JPG"), category: "ichimliklar" },
  { id: "p17", name: "Sharbat", price: 15000, desc: "1 litr, tabiiy meva sharbati", image: commonsImg("2021-04-20 19 06 46 A bottle of Ocean Spray Cranberry Juice in the Franklin Farm section of Oak Hill, Fairfax County, Virginia.jpg"), category: "ichimliklar" },
  { id: "p18", name: "Gazli ichimlik", price: 12000, desc: "1.5 litr", image: commonsImg("50 50 Soda Bottle 2013-04-08 20-38.jpg"), category: "ichimliklar" },

  // 🧼 UY-RO'ZG'OR
  { id: "p19", name: "Kir yuvish kukuni", price: 20000, desc: "1 kg", image: commonsImg("Ghari Detergent 1 kg Pack.jpg"), category: "uy-rozgor" },
  { id: "p20", name: "Idish yuvish vositasi", price: 10000, desc: "500 ml", image: commonsImg("HK Mid-levels 上環 Sheung Wan 般咸道 1 Bonham Road 嘉威花園 Cartwright Gardens 惠康 Wellcome store Supermarket goods SWIPE 洗潔精 May 2020 SS2 06.jpg"), category: "uy-rozgor" },
  { id: "p21", name: "Sovun", price: 5000, desc: "1 dona", image: commonsImg("Bars of pure Marseille and Aleppo soap, 2024.jpg"), category: "uy-rozgor" },
  { id: "p22", name: "Tualet qog'ozi", price: 16000, desc: "4 dona", image: commonsImg("Zewa Camomile toilet paper 3 layers.jpg"), category: "uy-rozgor" },
];

function initData() {
  const storedVersion = localStorage.getItem("nm_products_version");
  // Eski demo mahsulotlar (yoki versiya mos kelmasa) yangi assortiment bilan almashtiriladi
  if (!localStorage.getItem("nm_products") || storedVersion !== SEED_VERSION) {
    localStorage.setItem("nm_products", JSON.stringify(SEED_PRODUCTS));
    localStorage.setItem("nm_products_version", SEED_VERSION);
  }
  if (!localStorage.getItem("nm_orders")) {
    localStorage.setItem("nm_orders", JSON.stringify([]));
  }
}
initData();

// ---- Kategoriya bo'yicha gradient fon (rasm o'rniga chiroyli placeholder) ----
function categoryGradient(category) {
  switch (category) {
    case "oziq-ovqat":
      return "linear-gradient(135deg, var(--teal-600), var(--teal-900))";
    case "shirinliklar":
      return "linear-gradient(135deg, var(--gold-500), var(--gold-600))";
    case "ichimliklar":
      return "linear-gradient(135deg, var(--teal-700), var(--gold-600))";
    case "uy-rozgor":
      return "linear-gradient(135deg, var(--ink-soft), var(--teal-900))";
    default:
      return "linear-gradient(135deg, var(--teal-600), var(--teal-900))";
  }
}

// ---- Mahsulot kartochkasi rasmi: har doim haqiqiy fotosurat ko'rsatiladi.
// Agar biror sabab bilan rasm yuklanmasa (masalan internet aloqasi
// uzilsa), emoji yoki "rasm yo'q" yozuvi o'rniga neytral SVG belgi
// bilan kategoriya rangidagi orqa fon ko'rsatiladi ----
const FALLBACK_ICON_SVG = `<svg viewBox="0 0 64 64" width="40%" height="40%" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"><rect x="10" y="20" width="44" height="34" rx="3"/><path d="M10 28h44"/><path d="M22 20v-4a10 10 0 0 1 20 0v4"/></svg>`;

function productImageHTML(p) {
  const safeSvg = FALLBACK_ICON_SVG.replace(/'/g, "&#39;").replace(/"/g, "&quot;");
  const fallback = `this.parentElement.innerHTML='<div class=\\'product-emoji\\' style=\\'background:${categoryGradient(
    p.category
  )}\\'>${safeSvg}</div>'`;
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="${fallback}">`;
  }
  return `<div class="product-emoji" style="background:${categoryGradient(p.category)}">${FALLBACK_ICON_SVG}</div>`;
}

// ---- Mahsulotlarni kategoriya bo'yicha guruhlash ----
function groupByCategory(products) {
  const groups = {};
  CATEGORIES.forEach((c) => (groups[c.key] = []));
  products.forEach((p) => {
    const key = groups[p.category] ? p.category : "oziq-ovqat";
    groups[key].push(p);
  });
  return groups;
}

// ---- Yordamchi funksiyalar ----
function getProducts() {
  return JSON.parse(localStorage.getItem("nm_products") || "[]");
}
function saveProducts(list) {
  localStorage.setItem("nm_products", JSON.stringify(list));
}
function getOrders() {
  return JSON.parse(localStorage.getItem("nm_orders") || "[]");
}
function saveOrders(list) {
  localStorage.setItem("nm_orders", JSON.stringify(list));
}
function getCart() {
  return JSON.parse(sessionStorage.getItem("nm_cart") || "[]");
}
function saveCart(list) {
  sessionStorage.setItem("nm_cart", JSON.stringify(list));
}
function getSession() {
  return JSON.parse(sessionStorage.getItem("nm_session") || "null");
}
function setSession(session) {
  sessionStorage.setItem("nm_session", JSON.stringify(session));
}
function logout() {
  sessionStorage.removeItem("nm_session");
  window.location.href = "index.html";
}
function formatPrice(n) {
  return Number(n).toLocaleString("uz-UZ") + " so'm";
}
function requireRole(role) {
  const s = getSession();
  if (!s || s.role !== role) {
    window.location.href = "index.html";
  }
  return s;
}

// ===================================================================
// LOGIN SAHIFASI (index.html da ishlatiladi)
// ===================================================================
function initLoginPage() {
  const roleBtns = document.querySelectorAll(".role-switch button");
  const adminBox = document.getElementById("adminLoginBox");
  const form = document.getElementById("loginForm");
  const errorMsg = document.getElementById("errorMsg");

  roleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const role = btn.dataset.role;
      errorMsg.classList.remove("show");

      if (role === "buyer") {
        // Oluvchi uchun login/parol shart emas — to'g'ridan-to'g'ri do'konga o'tadi
        setSession({ role: "buyer" });
        window.location.href = "shop.html";
        return;
      }

      // Admin tanlandi — login/parol oynasini ko'rsatamiz
      roleBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      adminBox.classList.remove("hidden");
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const login = document.getElementById("loginInput").value.trim();
    const pass = document.getElementById("passInput").value.trim();

    if (!login || !pass) {
      errorMsg.textContent = "Iltimos, login va parolni kiriting.";
      errorMsg.classList.add("show");
      return;
    }

    if (login === ADMIN_LOGIN && pass === ADMIN_PASS) {
      setSession({ role: "admin", username: login });
      window.location.href = "admin.html";
    } else {
      errorMsg.textContent = "Login yoki parol xato. (Demo: admin / admin123)";
      errorMsg.classList.add("show");
    }
  });

  // Parolni tiklash modali
  const forgotBtn = document.getElementById("forgotBtn");
  const modal = document.getElementById("resetModal");
  const modalClose = document.getElementById("modalClose");
  const resetForm = document.getElementById("resetForm");
  const resetSuccess = document.getElementById("resetSuccess");

  forgotBtn.addEventListener("click", () => modal.classList.add("show"));
  modalClose.addEventListener("click", () => {
    modal.classList.remove("show");
    resetSuccess.classList.remove("show");
    resetForm.reset();
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("show");
  });
  resetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    resetSuccess.classList.add("show");
    resetForm.reset();
  });
}

// ===================================================================
// ADMIN PANEL (admin.html da ishlatiladi)
// ===================================================================
function initAdminPage() {
  const session = requireRole("admin");
  if (!session) return;
  document.getElementById("adminName").textContent = session.username;

  document.getElementById("logoutBtn").addEventListener("click", logout);

  // Tablar
  const tabs = document.querySelectorAll(".tabs button");
  const panels = document.querySelectorAll(".tab-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      panels.forEach((p) => p.classList.add("hidden"));
      document.getElementById(tab.dataset.target).classList.remove("hidden");
      if (tab.dataset.target === "ordersPanel") renderAdminOrders();
    });
  });

  renderAdminProducts();
  renderAdminOrders();

  const form = document.getElementById("productForm");
  const editIdField = document.getElementById("editId");
  const formTitle = document.getElementById("formTitle");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("pName").value.trim();
    const price = document.getElementById("pPrice").value.trim();
    const desc = document.getElementById("pDesc").value.trim();
    const fileInput = document.getElementById("pImage");
    const editId = editIdField.value;

    function saveWithImage(imageData) {
      let products = getProducts();
      if (editId) {
        products = products.map((p) =>
          p.id === editId
            ? { ...p, name, price, desc, image: imageData !== null ? imageData : p.image }
            : p
        );
        showToast("Mahsulot yangilandi");
      } else {
        products.push({
          id: "p" + Date.now(),
          name,
          price,
          desc,
          image: imageData || "",
        });
        showToast("Mahsulot qo'shildi");
      }
      saveProducts(products);
      resetForm();
      renderAdminProducts();
    }

    if (fileInput.files && fileInput.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => saveWithImage(ev.target.result);
      reader.readAsDataURL(fileInput.files[0]);
    } else {
      saveWithImage(null);
    }
  });

  document.getElementById("cancelEdit").addEventListener("click", resetForm);

  function resetForm() {
    form.reset();
    editIdField.value = "";
    formTitle.textContent = "Yangi mahsulot qo'shish";
    document.getElementById("cancelEdit").classList.add("hidden");
  }

  function renderAdminProducts() {
    const grid = document.getElementById("adminProductsGrid");
    const products = getProducts();
    if (products.length === 0) {
      grid.innerHTML = `<div class="empty">Hozircha mahsulot yo'q. Yuqoridagi formadan qo'shing.</div>`;
      return;
    }
    const groups = groupByCategory(products);
    grid.innerHTML = CATEGORIES.map((cat) => {
      const items = groups[cat.key];
      if (!items || items.length === 0) return "";
      return `
        <div class="category-block">
          <div class="category-heading">${cat.label}</div>
          <div class="products-grid">
            ${items
              .map(
                (p) => `
              <div class="product-card">
                <div class="product-img">${productImageHTML(p)}</div>
                <div class="product-body">
                  <h4>${p.name}</h4>
                  <div class="desc">${p.desc || ""}</div>
                  <div class="price">${formatPrice(p.price)}</div>
                  <div class="actions">
                    <button class="btn-sm" onclick="editProduct('${p.id}')">✏️ Tahrirlash</button>
                    <button class="btn-sm danger" onclick="deleteProduct('${p.id}')">🗑 O'chirish</button>
                  </div>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>`;
    }).join("");
  }

  window.editProduct = function (id) {
    const p = getProducts().find((x) => x.id === id);
    if (!p) return;
    document.getElementById("pName").value = p.name;
    document.getElementById("pPrice").value = p.price;
    document.getElementById("pDesc").value = p.desc || "";
    editIdField.value = id;
    formTitle.textContent = "Mahsulotni tahrirlash";
    document.getElementById("cancelEdit").classList.remove("hidden");
    document.querySelector('[data-target="productsPanel"]').click();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.deleteProduct = function (id) {
    if (!confirm("Mahsulotni o'chirmoqchimisiz?")) return;
    saveProducts(getProducts().filter((p) => p.id !== id));
    renderAdminProducts();
    showToast("Mahsulot o'chirildi");
  };

  function renderAdminOrders() {
    const tbody = document.getElementById("ordersBody");
    const orders = getOrders();
    if (orders.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="empty">Hali buyurtmalar yo'q</td></tr>`;
      return;
    }
    tbody.innerHTML = orders
      .slice()
      .reverse()
      .map((o) => {
        const total = o.items.reduce((sum, it) => sum + it.price * it.qty, 0);
        const itemsText = o.items.map((it) => `${it.name} x${it.qty}`).join(", ");
        const buyerText = o.buyerName
          ? `${o.buyerName}<br><span style="color:var(--ink-soft);font-size:12px">${o.buyerPhone || ""}</span>${
              o.buyerAddress ? `<br><span style="color:var(--ink-soft);font-size:11.5px">${o.buyerAddress}</span>` : ""
            }`
          : o.buyer || "-";
        return `
        <tr>
          <td>#${o.id.slice(-5)}</td>
          <td>${buyerText}</td>
          <td>${itemsText}</td>
          <td>${formatPrice(total)}</td>
          <td>
            <select class="status-select" onchange="updateOrderStatus('${o.id}', this.value)">
              ${["yangi", "jarayonda", "yetkazildi", "bekor"]
                .map(
                  (s) =>
                    `<option value="${s}" ${o.status === s ? "selected" : ""}>${s}</option>`
                )
                .join("")}
            </select>
          </td>
        </tr>`;
      })
      .join("");
  }

  window.updateOrderStatus = function (id, status) {
    const orders = getOrders().map((o) => (o.id === id ? { ...o, status } : o));
    saveOrders(orders);
    showToast("Buyurtma holati yangilandi");
  };
}

// ===================================================================
// OLUVCHI (SHOP) PANEL (shop.html da ishlatiladi)
// ===================================================================
function initShopPage() {
  const session = requireRole("buyer");
  if (!session) return;
  document.getElementById("logoutBtn").addEventListener("click", logout);

  const tabs = document.querySelectorAll(".tabs button");
  const panels = document.querySelectorAll(".tab-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      panels.forEach((p) => p.classList.add("hidden"));
      document.getElementById(tab.dataset.target).classList.remove("hidden");
      if (tab.dataset.target === "myOrdersPanel") renderMyOrders();
    });
  });

  renderShopProducts();
  renderCart();

  document.getElementById("cartFab").addEventListener("click", openCart);
  document.getElementById("closeCart").addEventListener("click", closeCart);
  document.getElementById("overlayDim").addEventListener("click", closeCart);
  document.getElementById("checkoutBtn").addEventListener("click", openCheckoutModal);

  // ---- Buyurtma ma'lumotlari modali ----
  const checkoutModal = document.getElementById("checkoutModal");
  const checkoutForm = document.getElementById("checkoutForm");
  const checkoutModalClose = document.getElementById("checkoutModalClose");

  function openCheckoutModal() {
    if (getCart().length === 0) {
      showToast("Savat bo'sh");
      return;
    }
    const saved = JSON.parse(sessionStorage.getItem("nm_buyer_info") || "null");
    if (saved) {
      document.getElementById("buyerNameInput").value = saved.name || "";
      document.getElementById("buyerPhoneInput").value = saved.phone || "";
      document.getElementById("buyerAddressInput").value = saved.address || "";
    }
    checkoutModal.classList.add("show");
  }
  function closeCheckoutModal() {
    checkoutModal.classList.remove("show");
  }
  checkoutModalClose.addEventListener("click", closeCheckoutModal);
  checkoutModal.addEventListener("click", (e) => {
    if (e.target === checkoutModal) closeCheckoutModal();
  });
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("buyerNameInput").value.trim();
    const phone = document.getElementById("buyerPhoneInput").value.trim();
    const address = document.getElementById("buyerAddressInput").value.trim();
    if (!name || !phone || !address) {
      showToast("Iltimos, barcha maydonlarni to'ldiring");
      return;
    }
    sessionStorage.setItem("nm_buyer_info", JSON.stringify({ name, phone, address }));
    checkout({ name, phone, address });
    closeCheckoutModal();
    checkoutForm.reset();
  });

  function openCart() {
    document.getElementById("cartDrawer").classList.add("open");
    document.getElementById("overlayDim").classList.add("show");
  }
  function closeCart() {
    document.getElementById("cartDrawer").classList.remove("open");
    document.getElementById("overlayDim").classList.remove("show");
  }

  function renderShopProducts() {
    const grid = document.getElementById("shopProductsGrid");
    const products = getProducts();
    if (products.length === 0) {
      grid.innerHTML = `<div class="empty">Hozircha mahsulotlar mavjud emas.</div>`;
      return;
    }
    const groups = groupByCategory(products);
    grid.innerHTML = CATEGORIES.map((cat) => {
      const items = groups[cat.key];
      if (!items || items.length === 0) return "";
      return `
        <div class="category-block">
          <div class="category-heading">${cat.label}</div>
          <div class="products-grid">
            ${items
              .map(
                (p) => `
              <div class="product-card">
                <div class="product-img">${productImageHTML(p)}</div>
                <div class="product-body">
                  <h4>${p.name}</h4>
                  <div class="desc">${p.desc || ""}</div>
                  <div class="price">${formatPrice(p.price)}</div>
                  <div class="actions">
                    <button class="btn-sm gold" onclick="addToCart('${p.id}')">🛒 Savatga</button>
                  </div>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>`;
    }).join("");
  }

  window.addToCart = function (id) {
    const cart = getCart();
    const existing = cart.find((c) => c.productId === id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ productId: id, qty: 1 });
    }
    saveCart(cart);
    renderCart();
    showToast("Savatga qo'shildi");
  };

  function renderCart() {
    const cart = getCart();
    const products = getProducts();
    const container = document.getElementById("cartItems");
    const countEl = document.getElementById("cartCount");
    const totalEl = document.getElementById("cartTotal");

    countEl.textContent = cart.reduce((sum, c) => sum + c.qty, 0);

    if (cart.length === 0) {
      container.innerHTML = `<div class="empty">Savat bo'sh</div>`;
      totalEl.textContent = formatPrice(0);
      return;
    }

    let total = 0;
    container.innerHTML = cart
      .map((c) => {
        const p = products.find((x) => x.id === c.productId);
        if (!p) return "";
        total += p.price * c.qty;
        return `
        <div class="cart-item">
          <div>${p.name}<br><span style="color:var(--ink-soft);font-size:12px">${formatPrice(
          p.price
        )}</span></div>
          <div class="qty-ctrl">
            <button onclick="changeQty('${c.productId}', -1)">−</button>
            <span>${c.qty}</span>
            <button onclick="changeQty('${c.productId}', 1)">+</button>
          </div>
        </div>`;
      })
      .join("");
    totalEl.textContent = formatPrice(total);
  }

  window.changeQty = function (productId, delta) {
    let cart = getCart();
    cart = cart
      .map((c) => (c.productId === productId ? { ...c, qty: c.qty + delta } : c))
      .filter((c) => c.qty > 0);
    saveCart(cart);
    renderCart();
  };

  function checkout(buyerInfo) {
    const cart = getCart();
    if (cart.length === 0) {
      showToast("Savat bo'sh");
      return;
    }
    const products = getProducts();
    const items = cart.map((c) => {
      const p = products.find((x) => x.id === c.productId);
      return { name: p.name, price: p.price, qty: c.qty };
    });
    const orders = getOrders();
    orders.push({
      id: "o" + Date.now(),
      buyerName: buyerInfo.name,
      buyerPhone: buyerInfo.phone,
      buyerAddress: buyerInfo.address,
      items,
      status: "yangi",
      date: new Date().toLocaleDateString("uz-UZ"),
    });
    saveOrders(orders);
    saveCart([]);
    renderCart();
    closeCart();
    showToast("Buyurtma qabul qilindi!");
  }

  function renderMyOrders() {
    const list = document.getElementById("myOrdersList");
    const saved = JSON.parse(sessionStorage.getItem("nm_buyer_info") || "null");
    const orders = saved
      ? getOrders().filter((o) => o.buyerPhone === saved.phone)
      : [];
    if (orders.length === 0) {
      list.innerHTML = `<div class="empty">Sizda hali buyurtmalar yo'q</div>`;
      return;
    }
    list.innerHTML = orders
      .slice()
      .reverse()
      .map((o) => {
        const total = o.items.reduce((s, it) => s + it.price * it.qty, 0);
        return `
        <div class="card" style="margin-bottom:14px">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px">
            <strong>Buyurtma #${o.id.slice(-5)}</strong>
            <span class="badge ${o.status}">${o.status}</span>
          </div>
          <div style="font-size:13px;color:var(--ink-soft);margin-bottom:6px">${o.date}</div>
          <div style="font-size:13.5px;margin-bottom:6px">${o.items
            .map((it) => `${it.name} x${it.qty}`)
            .join(", ")}</div>
          <div style="font-weight:800;color:var(--teal-700)">${formatPrice(total)}</div>
        </div>`;
      })
      .join("");
  }
}

// ---- Toast ----
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}
