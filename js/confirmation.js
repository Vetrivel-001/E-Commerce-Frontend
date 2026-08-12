// ============================================================
// VR-TECH - Order Confirmation Page Logic
// ============================================================

(function () {
    const order = getLS(LS_KEYS.lastOrder, null);
    const box = document.getElementById("confirm-box");

    if (!order) {
        box.innerHTML =
            '<div class="empty-icon">?</div>' +
            "<h1>No recent order</h1>" +
            "<p>You have not placed any order yet.</p>" +
            '<div class="confirm-actions"><a href="search.html" class="btn btn-primary">Start Shopping</a></div>';
        return;
    }

    document.getElementById("order-id").textContent = order.id;
    document.getElementById("confirm-total").textContent = formatPrice(order.total);
    if (order.email) document.getElementById("confirm-email").textContent = order.email;

    const itemsWrap = document.getElementById("confirm-items");
    (order.items || []).forEach(function (item) {
        const row = document.createElement("div");
        row.className = "order-summary-item";
        row.innerHTML = '<span>' + item.name + ' × ' + item.qty + '</span>' +
            '<span>' + formatPrice(item.price * item.qty) + '</span>';
        itemsWrap.appendChild(row);
    });
})();
