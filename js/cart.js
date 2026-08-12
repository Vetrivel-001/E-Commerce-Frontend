// ============================================================
// VR-TECH - Cart Page Logic
// Renders cart rows and the order summary sidebar.
// ============================================================

(function () {
    const itemsWrap = document.getElementById("cart-items");
    const summary = document.getElementById("cart-summary");

    if (!itemsWrap || !summary) return;

    if (!showLoginPrompt(itemsWrap, "Login to view your cart and checkout.")) {
        summary.style.display = "none";
        return;
    }

    const elSubtotal = document.getElementById("sum-subtotal");
    const elDiscount = document.getElementById("sum-discount");
    const elDelivery = document.getElementById("sum-delivery");
    const elTotal = document.getElementById("sum-total");

    document.getElementById("checkout-btn").addEventListener("click", function () {
        const items = getCartItems();
        if (!items.length) return;
        setLS(LS_KEYS.checkoutMode, "cart");
        location.href = "checkout.html?mode=cart";
    });

    function updateSummary(totals) {
        elSubtotal.textContent = formatPrice(totals.subtotal);
        elDiscount.textContent = "-" + formatPrice(totals.discount);
        elDelivery.textContent = totals.delivery === 0 ? "Free" : formatPrice(totals.delivery);
        elTotal.textContent = formatPrice(totals.total);
    }

    function createCartRow(item) {
        const row = document.createElement("div");
        row.className = "cart-item";

        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.name;

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h3");
        const nameLink = document.createElement("a");
        nameLink.href = "product.html?id=" + item.id;
        nameLink.textContent = item.name;
        name.appendChild(nameLink);

        const brand = document.createElement("p");
        brand.className = "product-meta";
        brand.textContent = item.brand;

        const price = document.createElement("p");
        price.className = "item-price";
        price.textContent = formatPrice(item.price) + " each";

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "remove-btn";
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", function () {
            removeFromCart(item.id);
            render();
        });

        info.appendChild(name);
        info.appendChild(brand);
        info.appendChild(price);
        info.appendChild(removeBtn);

        // Quantity control
        const qtyWrap = document.createElement("div");
        qtyWrap.className = "qty-control";

        const minus = document.createElement("button");
        minus.type = "button";
        minus.textContent = "−";
        minus.setAttribute("aria-label", "Decrease quantity");
        minus.addEventListener("click", function () {
            if (item.qty > 1) {
                updateCartQty(item.id, item.qty - 1);
                render();
            }
        });

        const qtyInput = document.createElement("input");
        qtyInput.type = "number";
        qtyInput.value = item.qty;
        qtyInput.min = "1";
        qtyInput.max = "99";
        qtyInput.setAttribute("aria-label", "Quantity");
        qtyInput.addEventListener("change", function () {
            updateCartQty(item.id, Number(qtyInput.value));
            render();
        });

        const plus = document.createElement("button");
        plus.type = "button";
        plus.textContent = "+";
        plus.setAttribute("aria-label", "Increase quantity");
        plus.addEventListener("click", function () {
            updateCartQty(item.id, item.qty + 1);
            render();
        });

        qtyWrap.appendChild(minus);
        qtyWrap.appendChild(qtyInput);
        qtyWrap.appendChild(plus);

        // Subtotal
        const priceCol = document.createElement("div");
        priceCol.className = "cart-item-price";
        const subLabel = document.createElement("p");
        subLabel.style.color = "#6b7280";
        subLabel.style.fontSize = "13px";
        subLabel.textContent = "Subtotal";
        const subValue = document.createElement("p");
        subValue.className = "item-subtotal";
        subValue.textContent = formatPrice(item.price * item.qty);
        priceCol.appendChild(subLabel);
        priceCol.appendChild(subValue);

        row.appendChild(img);
        row.appendChild(info);
        row.appendChild(qtyWrap);
        row.appendChild(priceCol);

        return row;
    }

    function renderEmpty() {
        itemsWrap.innerHTML =
            '<div class="empty-state">' +
            '<div class="empty-icon">🛒</div>' +
            "<h2>Your cart is empty</h2>" +
            "<p>Looks like you have not added anything yet.</p>" +
            '<a href="search.html" class="btn btn-primary">Start Shopping</a>' +
            "</div>";
        summary.style.display = "none";
    }

    function render() {
        const totals = calculateTotals();

        if (!totals.items.length) {
            renderEmpty();
            return;
        }

        summary.style.display = "block";
        updateSummary(totals);

        itemsWrap.innerHTML = "";
        totals.items.forEach(function (item) {
            itemsWrap.appendChild(createCartRow(item));
        });
    }

    render();
})();
