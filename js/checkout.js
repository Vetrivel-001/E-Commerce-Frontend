// ============================================================
// VR-TECH - Checkout Page Logic
// Supports cart checkout and "Buy Now" single-item checkout.
// ============================================================

(function () {
    const form = document.getElementById("checkout-form");
    const placeOrderBtn = document.getElementById("place-order-btn");
    if (!form || !placeOrderBtn) return;

    if (!getCurrentUser()) {
        const layout = document.querySelector(".checkout-layout");
        if (layout) {
            layout.innerHTML = "";
            showLoginPrompt(layout, "Login to place your order.");
        }
        return;
    }

    const mode = new URLSearchParams(window.location.search).get("mode") === "buynow" ? "buynow" : "cart";

    // ---------- Build item list ----------
    let items = [];
    if (mode === "buynow") {
        const buyNow = getLS(LS_KEYS.buyNow, null);
        if (buyNow) {
            const product = getProduct(buyNow.id);
            if (product) items = [Object.assign({}, product, { qty: Math.max(1, Number(buyNow.qty) || 1) })];
        }
    } else {
        items = getCartItems();
    }

    if (!items.length) {
        location.href = "Cart.html";
        return;
    }

    // ---------- Totals ----------
    function totalsFor(list) {
        const subtotal = list.reduce(function (sum, i) { return sum + i.price * i.qty; }, 0);
        const discount = Math.round(subtotal * 0.05);
        const delivery = (subtotal === 0 || subtotal >= 50000) ? 0 : 99;
        const total = subtotal - discount + delivery;
        return { subtotal: subtotal, discount: discount, delivery: delivery, total: total };
    }

    // ---------- Render summary ----------
    const totals = totalsFor(items);
    const itemsWrap = document.getElementById("checkout-items");

    items.forEach(function (item) {
        const row = document.createElement("div");
        row.className = "order-summary-item";
        row.innerHTML = '<span>' + item.name + ' × ' + item.qty + '</span>' +
            '<span>' + formatPrice(item.price * item.qty) + '</span>';
        itemsWrap.appendChild(row);
    });

    document.getElementById("co-subtotal").textContent = formatPrice(totals.subtotal);
    document.getElementById("co-discount").textContent = "-" + formatPrice(totals.discount);
    document.getElementById("co-delivery").textContent = totals.delivery === 0 ? "Free" : formatPrice(totals.delivery);
    document.getElementById("co-total").textContent = formatPrice(totals.total);

    // ---------- Prefill from logged-in user ----------
    const user = getCurrentUserData();
    if (user) {
        if (user.name) document.getElementById("name").value = user.name;
        if (user.phone) document.getElementById("phone").value = user.phone;
        if (user.email) document.getElementById("email").value = user.email;
    }

    // ---------- Payment selection ----------
    document.querySelectorAll(".payment-option").forEach(function (option) {
        option.addEventListener("click", function () {
            document.querySelectorAll(".payment-option").forEach(function (o) {
                o.classList.remove("selected");
            });
            option.classList.add("selected");
            const radio = option.querySelector("input[type=radio]");
            if (radio) radio.checked = true;
        });
    });
    const initialSelected = document.querySelector(".payment-option input:checked");
    if (initialSelected) initialSelected.closest(".payment-option").classList.add("selected");

    // ---------- Validation ----------
    function validateField(input, valid, message) {
        const field = input.closest(".field");
        const error = field.querySelector(".field-error");
        if (valid) {
            field.classList.remove("invalid");
            if (error) error.textContent = "";
        } else {
            field.classList.add("invalid");
            if (error) error.textContent = message;
        }
        return valid;
    }

    function validate() {
        let ok = true;

        ok = validateField(
            document.getElementById("name"),
            document.getElementById("name").value.trim().length >= 3,
            "Please enter your full name."
        ) && ok;

        const phone = document.getElementById("phone").value.trim();
        ok = validateField(
            document.getElementById("phone"),
            /^[6-9]\d{9}$/.test(phone),
            "Enter a valid 10-digit mobile number."
        ) && ok;

        const email = document.getElementById("email").value.trim();
        ok = validateField(
            document.getElementById("email"),
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
            "Enter a valid email address."
        ) && ok;

        ok = validateField(
            document.getElementById("address"),
            document.getElementById("address").value.trim().length >= 5,
            "Enter your complete address."
        ) && ok;

        ok = validateField(
            document.getElementById("city"),
            document.getElementById("city").value.trim().length >= 2,
            "Enter your city."
        ) && ok;

        ok = validateField(
            document.getElementById("state"),
            document.getElementById("state").value.trim().length >= 2,
            "Enter your state."
        ) && ok;

        const pincode = document.getElementById("pincode").value.trim();
        ok = validateField(
            document.getElementById("pincode"),
            /^\d{6}$/.test(pincode),
            "Enter a valid 6-digit pincode."
        ) && ok;

        return ok;
    }

    // ---------- Place order ----------
    function placeOrder() {
        if (!validate()) {
            showToast("Please fill all the fields correctly", "error");
            return;
        }

        const payment = document.querySelector("input[name=payment]:checked");
        const currentUser = getCurrentUserData();

        const order = {
            id: "VR" + Math.floor(100000 + Math.random() * 900000),
            date: new Date().toLocaleString("en-IN"),
            items: items.map(function (i) {
                return { id: i.id, name: i.name, brand: i.brand, image: i.image, qty: i.qty, price: i.price };
            }),
            subtotal: totals.subtotal,
            discount: totals.discount,
            delivery: totals.delivery,
            total: totals.total,
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            address: document.getElementById("address").value.trim(),
            city: document.getElementById("city").value.trim(),
            state: document.getElementById("state").value.trim(),
            pincode: document.getElementById("pincode").value.trim(),
            payment: payment ? payment.value : "Cash on Delivery",
            status: "Confirmed",
            userEmail: currentUser ? currentUser.email : "guest"
        };

        const orders = getLS(LS_KEYS.orders, []);
        orders.unshift(order);
        setLS(LS_KEYS.orders, orders);
        setLS(LS_KEYS.lastOrder, order);

        if (mode === "cart") setLS(LS_KEYS.cart, []);
        setLS(LS_KEYS.buyNow, null);

        location.href = "confirmation.html";
    }

    placeOrderBtn.addEventListener("click", placeOrder);

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        placeOrder();
    });
})();
