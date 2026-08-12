// ============================================================
// VR-TECH - Shared App Logic
// Cart, Wishlist, Toast, Header, Search - used on every page.
// ============================================================

// Keys used in LocalStorage
const LS_KEYS = {
    cart: "vrtech_cart",
    wishlist: "vrtech_wishlist",
    users: "vrtech_users",
    currentUser: "vrtech_current_user",
    orders: "vrtech_orders",
    lastOrder: "vrtech_last_order",
    buyNow: "vrtech_buynow",
    checkoutMode: "vrtech_checkout_mode"
};

// ---------- LocalStorage helpers ----------
function getLS(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        return fallback;
    }
}

function setLS(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        showToast("Storage is not available", "error");
    }
}

// ---------- Product helpers ----------
function getProduct(id) {
    return PRODUCTS.find(function (p) { return p.id === Number(id); });
}

function getCategoryLabel(key) {
    return CATEGORY_LABELS[key] || key;
}

function formatPrice(amount) {
    return "₹" + new Intl.NumberFormat("en-IN").format(amount);
}

// ---------- Cart ----------
// ---------- Auth guard ----------
function requireLogin() {
    if (getCurrentUser()) return true;
    showToast("Please login to continue", "info");
    return false;
}

// Renders the shared "You are not logged in" prompt into a container.
// Returns true when the user is logged in, false otherwise.
function showLoginPrompt(container, message) {
    const user = getCurrentUser();
    if (user) return true;
    if (container) {
        container.innerHTML =
            '<div class="empty-state">' +
            '<div class="empty-icon">🙁</div>' +
            "<h2>You are not logged in</h2>" +
            "<p>" + (message || "Login to access this feature.") + "</p>" +
            '<a href="login.html" class="btn btn-primary">Login</a> ' +
            '<a href="register.html" class="btn btn-outline">Create Account</a>' +
            "</div>";
    }
    return false;
}

function getCart() {
    return getLS(LS_KEYS.cart, []);
}

function saveCart(cart) {
    setLS(LS_KEYS.cart, cart);
    updateCartBadge();
}

function getCartCount() {
    return getCart().reduce(function (sum, item) { return sum + item.qty; }, 0);
}

function addToCart(id, qty) {
    if (!requireLogin()) return;
    id = Number(id);
    qty = Number(qty) || 1;

    const cart = getCart();
    const existing = cart.find(function (item) { return item.id === id; });

    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: id, qty: qty });
    }

    saveCart(cart);

    const product = getProduct(id);
    showToast((product ? product.name : "Product") + " added to cart");
}

function updateCartQty(id, qty) {
    id = Number(id);
    qty = Math.max(1, Number(qty) || 1);

    const cart = getCart();
    const item = cart.find(function (i) { return i.id === id; });

    if (item) {
        item.qty = qty;
        saveCart(cart);
    }
}

function removeFromCart(id) {
    const cart = getCart().filter(function (item) { return item.id !== Number(id); });
    saveCart(cart);
    showToast("Removed from cart", "info");
}

// Cart rows joined with product details
function getCartItems() {
    return getCart().map(function (item) {
        const product = getProduct(item.id);
        if (!product) return null;
        return Object.assign({}, product, { qty: item.qty });
    }).filter(Boolean);
}

// Subtotal, Discount, Delivery and Grand Total
function calculateTotals() {
    const items = getCartItems();
    const subtotal = items.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
    const discount = Math.round(subtotal * 0.05);       // demo 5% discount
    const delivery = (subtotal === 0 || subtotal >= 50000) ? 0 : 99; // free above ₹50,000
    const total = subtotal - discount + delivery;
    return { items: items, subtotal: subtotal, discount: discount, delivery: delivery, total: total };
}

// ---------- Wishlist ----------
function getWishlist() {
    return getLS(LS_KEYS.wishlist, []);
}

function saveWishlist(wishlist) {
    setLS(LS_KEYS.wishlist, wishlist);
    updateWishlistBadge();
}

function isInWishlist(id) {
    return getWishlist().indexOf(Number(id)) !== -1;
}

function toggleWishlist(id) {
    if (!requireLogin()) return;
    id = Number(id);
    const wishlist = getWishlist();
    const index = wishlist.indexOf(id);

    if (index !== -1) {
        wishlist.splice(index, 1);
        showToast("Removed from wishlist", "info");
    } else {
        wishlist.push(id);
        showToast("Added to wishlist");
    }

    saveWishlist(wishlist);
    return isInWishlist(id);
}

// ---------- Users (demo login) ----------
function getUsers() {
    return getLS(LS_KEYS.users, []);
}

function saveUsers(users) {
    setLS(LS_KEYS.users, users);
}

function getCurrentUser() {
    return getLS(LS_KEYS.currentUser, null);
}

function setCurrentUser(email) {
    setLS(LS_KEYS.currentUser, email);
    updateAccountLabel();
}

function clearCurrentUser() {
    localStorage.removeItem(LS_KEYS.currentUser);
    updateAccountLabel();
}

function findUser(email) {
    const clean = (email || "").toLowerCase().trim();
    return getUsers().find(function (u) { return u.email === clean; });
}

function getCurrentUserData() {
    const email = getCurrentUser();
    if (!email) return null;
    return findUser(email) || null;
}

// ---------- Toast notification ----------
function showToast(message, type) {
    type = type || "success";

    let container = document.getElementById("toast-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast toast-" + type;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(function () {
        toast.classList.add("toast-hide");
        setTimeout(function () { toast.remove(); }, 300);
    }, 2600);
}

// ---------- Rating stars ----------
function ratingStars(rating) {
    const full = Math.round(rating);
    let stars = "";
    for (let i = 0; i < full; i++) stars += "★";
    for (let i = full; i < 5; i++) stars += "☆";
    return stars;
}

// ---------- Product card ----------
function discountPercent(product) {
    if (!product.oldPrice || product.oldPrice <= product.price) return 0;
    return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}

function createProductCard(product) {
    const card = document.createElement("div");
    card.className = "product-card p1";

    const inWishlist = isInWishlist(product.id);

    // Image area (links to product details)
    const media = document.createElement("div");
    media.className = "card-media";

    const imageLink = document.createElement("a");
    imageLink.className = "img-link";
    imageLink.href = "product.html?id=" + product.id;
    imageLink.setAttribute("aria-label", "View details of " + product.name);

    const image = document.createElement("img");
    image.className = "m";
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";
    imageLink.appendChild(image);

    // Discount badge (computed from oldPrice/price)
    const off = discountPercent(product);
    if (off > 0) {
        const badge = document.createElement("span");
        badge.className = "discount-badge";
        badge.textContent = off + "% OFF";
        media.appendChild(badge);
    }

    // Wishlist heart button (top-right)
    const wishlistBtn = document.createElement("button");
    wishlistBtn.type = "button";
    wishlistBtn.className = "wishlist-btn" + (inWishlist ? " active" : "");
    wishlistBtn.setAttribute("aria-label", "Toggle wishlist");
    wishlistBtn.innerHTML = inWishlist ? "♥" : "♡";

    wishlistBtn.addEventListener("click", function (event) {
        event.preventDefault();
        const now = toggleWishlist(product.id);
        wishlistBtn.classList.toggle("active", now);
        wishlistBtn.innerHTML = now ? "♥" : "♡";
    });

    // Card body
    const body = document.createElement("div");
    body.className = "card-body";

    const brand = document.createElement("p");
    brand.className = "product-brand";
    brand.textContent = product.brand;

    const name = document.createElement("a");
    name.className = "product-name";
    name.href = "product.html?id=" + product.id;
    name.textContent = product.name;

    const rating = document.createElement("p");
    rating.className = "product-rating";
    rating.innerHTML = ratingStars(product.rating) + '<span>(' + product.rating.toFixed(1) + ')</span>';

    const priceRow = document.createElement("div");
    priceRow.className = "price-row";

    const price = document.createElement("span");
    price.className = "price";
    price.textContent = formatPrice(product.price);
    priceRow.appendChild(price);

    if (product.oldPrice) {
        const oldPrice = document.createElement("span");
        oldPrice.className = "old-price";
        oldPrice.textContent = formatPrice(product.oldPrice);
        priceRow.appendChild(oldPrice);
    }

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "add-to-cart";
    addButton.textContent = "Add to Cart";
    addButton.addEventListener("click", function () {
        addToCart(product.id);
        addButton.classList.add("added");
        addButton.innerHTML = '<i class="fa-solid fa-check"></i> Added';
        setTimeout(function () {
            addButton.classList.remove("added");
            addButton.textContent = "Add to Cart";
        }, 1800);
    });

    body.appendChild(brand);
    body.appendChild(name);
    body.appendChild(rating);
    body.appendChild(priceRow);
    body.appendChild(addButton);

    media.appendChild(imageLink);
    card.appendChild(media);
    card.appendChild(wishlistBtn);
    card.appendChild(body);

    return card;
}

// ---------- Header / Navigation ----------
function updateCartBadge() {
    const badge = document.getElementById("cart-badge");
    if (!badge) return;

    const count = getCurrentUser() ? getCartCount() : 0;
    badge.textContent = count > 0 ? count : "";
    badge.style.display = count > 0 ? "inline-block" : "none";
}

function updateWishlistBadge() {
    const badge = document.getElementById("wishlist-badge");
    if (!badge) return;

    const count = getCurrentUser() ? getWishlist().length : 0;
    badge.textContent = count > 0 ? count : "";
    badge.style.display = count > 0 ? "inline-block" : "none";
}

function updateAccountLabel() {
    const accountLink = document.getElementById("account-link");
    const accountLabel = document.getElementById("account-label");
    const loginLink = document.getElementById("login-link");
    const loginLabel = document.getElementById("login-label");
    const loginIcon = document.getElementById("login-link-icon");

    const user = getCurrentUserData();
    if (user) {
        const firstName = (user.name || "Account").split(" ")[0];
        if (accountLink) accountLink.href = "account.html";
        if (accountLabel) accountLabel.textContent = firstName.toUpperCase();
        if (loginLink) {
            loginLink.href = "login.html";
            loginLink.classList.remove("login-logged-out");
            loginLink.classList.add("login-logged-in");
        }
        if (loginLabel) loginLabel.textContent = "LOGOUT";
        if (loginIcon) loginIcon.className = "fa-solid fa-arrow-left-from-bracket";
    } else {
        if (accountLink) accountLink.href = "account.html";
        if (accountLabel) accountLabel.textContent = "PROFILE";
        if (loginLink) {
            loginLink.href = "login.html";
            loginLink.classList.add("login-logged-out");
            loginLink.classList.remove("login-logged-in");
        }
        if (loginLabel) loginLabel.textContent = "LOGIN";
        if (loginIcon) loginIcon.className = "fa-solid fa-arrow-right-to-bracket";
    }
}

// Mobile hamburger menu
function injectMobileMenu() {
    const toggle = document.getElementById("menu-toggle");

    if (toggle && !document.getElementById("mobile-menu")) {
        const menu = document.createElement("nav");
        menu.id = "mobile-menu";
        menu.className = "mobile-menu";
        menu.setAttribute("aria-label", "Mobile navigation");
        menu.innerHTML =
            '<div class="mobile-menu-head"><img src="img/LOGO1.png" alt="VR-TECH">' +
            '<button type="button" class="mobile-menu-close" id="mobile-menu-close" aria-label="Close menu">×</button></div>' +
            '<a href="index.html">Home</a>' +
            '<a href="Mobiles.html">Mobiles</a>' +
            '<a href="Laptops.html">Laptops</a>' +
            '<a href="Watch.html">Watches</a>' +
            '<a href="Headphones.html">Headphones</a>' +
            '<a href="Gadgets.html">Gadgets</a>' +
            '<a href="search.html">All Products</a>' +
            '<a href="wishlist.html">Wishlist</a>' +
            '<a href="Cart.html">Cart</a>' +
            '<a href="login.html">Login</a>' +
            '<a href="account.html">Profile</a>';
        document.body.appendChild(menu);
    }

    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    function openMenu() {
        menu.classList.add("open");
        menu.setAttribute("aria-hidden", "false");
        toggle.setAttribute("aria-expanded", "true");
        document.body.classList.add("no-scroll");
    }

    function closeMenu() {
        menu.classList.remove("open");
        menu.setAttribute("aria-hidden", "true");
        toggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("no-scroll");
    }

    toggle.addEventListener("click", function () {
        if (menu.classList.contains("open")) closeMenu(); else openMenu();
    });

    const closeBtn = document.getElementById("mobile-menu-close");
    if (closeBtn) closeBtn.addEventListener("click", closeMenu);

    menu.addEventListener("click", function (event) {
        if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeMenu();
    });
}

// Search input behaviour
function initSearch() {
    const input = document.getElementById("sr");
    const clearBtn = document.getElementById("search-clear");
    if (!input) return;

    input.addEventListener("input", function () {
        if (clearBtn) clearBtn.hidden = input.value.length === 0;
        if (window.handleSearchInput) window.handleSearchInput(input.value);
    });

    input.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            const query = input.value.trim();
            if (query) location.href = "search.html?q=" + encodeURIComponent(query);
        }
    });

    if (clearBtn) {
        clearBtn.addEventListener("click", function () {
            input.value = "";
            clearBtn.hidden = true;
            if (window.handleSearchInput) window.handleSearchInput("");
            input.focus();
        });
    }
}

// Set the active nav link (desktop + mobile menu) based on the current page
function setActiveNav() {
    var path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    var activeHrefs = [];
    var first = path.split("?")[0];

    if (first === "index.html") {
        activeHrefs = ["index.html"];
    } else if (first === "wishlist.html") {
        activeHrefs = ["wishlist.html"];
    } else if (first === "cart.html" || first === "checkout.html" || first === "confirmation.html") {
        activeHrefs = ["cart.html"];
    } else if (first === "search.html" || first === "product.html" ||
               first === "mobiles.html" || first === "laptops.html" ||
               first === "watch.html" || first === "headphones.html" || first === "gadgets.html") {
        activeHrefs = ["search.html"];
    } else if (first === "login.html" || first === "register.html" || first === "forgot-password.html") {
        activeHrefs = ["login.html"];
    } else if (first === "account.html" || first === "orders.html") {
        activeHrefs = ["account.html"];
    }

    var links = document.querySelectorAll(".iname-link, .mobile-menu a");
    links.forEach(function (link) {
        var href = (link.getAttribute("href") || "").toLowerCase().split("?")[0];
        if (activeHrefs.indexOf(href) !== -1) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

// Run on every page
document.addEventListener("DOMContentLoaded", function () {
    injectMobileMenu();
    updateCartBadge();
    updateWishlistBadge();
    updateAccountLabel();
    initSearch();
    setActiveNav();

    const loginLink = document.getElementById("login-link");
    if (loginLink) {
        loginLink.addEventListener("click", function (event) {
            if (getCurrentUser()) {
                event.preventDefault();
                clearCurrentUser();
                updateAccountLabel();
                showToast("Logged out successfully", "info");
                setTimeout(function () { location.href = "login.html"; }, 700);
            }
        });
    }
});
