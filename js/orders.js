// ============================================================
// VR-TECH - My Orders Page Logic
// ============================================================

(function () {
    const wrap = document.getElementById("orders-list");
    if (!wrap) return;

    if (!showLoginPrompt(wrap, "Login to view your orders.")) return;

    const user = getCurrentUserData();
    const allOrders = getLS(LS_KEYS.orders, []);
    const orders = user ? allOrders.filter(function (o) { return o.userEmail === user.email; }) : [];

    if (!orders.length) {
        wrap.innerHTML =
            '<div class="empty-state" style="background:#fff; border-radius:12px;">' +
            '<div class="empty-icon">📦</div>' +
            "<h2>No orders yet</h2>" +
            "<p>When you place an order it will show up here.</p>" +
            '<a href="search.html" class="btn btn-primary">Start Shopping</a>' +
            "</div>";
        return;
    }

    orders.forEach(function (order) {
        const card = document.createElement("div");
        card.className = "order-card";

        const head = document.createElement("div");
        head.className = "order-card-head";

        const title = document.createElement("div");
        title.innerHTML = "<strong>Order #" + order.id + "</strong><br>" +
            '<span class="order-date">' + (order.date || "") + "</span>";
        head.appendChild(title);

        const status = document.createElement("span");
        status.className = "status-badge status-" + (order.status || "Confirmed");
        status.textContent = order.status || "Confirmed";
        head.appendChild(status);

        card.appendChild(head);

        const items = order.items || [];
        items.forEach(function (item) {
            const row = document.createElement("div");
            row.className = "order-item-row";
            row.innerHTML = "<span>" + item.name + " × " + item.qty + "</span>" +
                "<span>" + formatPrice(item.price * item.qty) + "</span>";
            card.appendChild(row);
        });

        const total = document.createElement("div");
        total.className = "order-total";
        total.innerHTML = "<span>Total (" + order.payment + ")</span><span>" + formatPrice(order.total) + "</span>";
        card.appendChild(total);

        const address = document.createElement("p");
        address.style.marginTop = "10px";
        address.style.fontSize = "13px";
        address.style.color = "#6b7280";
        address.textContent = "Deliver to: " + (order.name || "") + ", " + (order.address || "") +
            ", " + (order.city || "") + " - " + (order.pincode || "");
        card.appendChild(address);

        wrap.appendChild(card);
    });
})();
