// ============================================================
// VR-TECH - Wishlist Page Logic
// ============================================================

(function () {
    const wrap = document.getElementById("wishlist-items");
    if (!wrap) return;

    if (!showLoginPrompt(wrap, "Login to view and manage your wishlist.")) return;

    function createWishlistRow(product) {
        const row = document.createElement("div");
        row.className = "wishlist-item";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;

        const info = document.createElement("div");
        info.className = "wishlist-item-info";

        const name = document.createElement("h3");
        const nameLink = document.createElement("a");
        nameLink.href = "product.html?id=" + product.id;
        nameLink.textContent = product.name;
        name.appendChild(nameLink);

        const brand = document.createElement("p");
        brand.className = "product-meta";
        brand.textContent = product.brand;

        const rating = document.createElement("p");
        rating.className = "product-rating";
        rating.textContent = ratingStars(product.rating) + " " + product.rating.toFixed(1);

        const price = document.createElement("p");
        price.className = "item-price";
        price.textContent = formatPrice(product.price);

        info.appendChild(name);
        info.appendChild(brand);
        info.appendChild(rating);
        info.appendChild(price);

        const actions = document.createElement("div");
        actions.className = "wishlist-item-actions";

        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "btn btn-primary";
        addBtn.textContent = "Add to Cart";
        addBtn.addEventListener("click", function () {
            addToCart(product.id, 1);
        });

        const viewBtn = document.createElement("a");
        viewBtn.className = "btn btn-outline";
        viewBtn.href = "product.html?id=" + product.id;
        viewBtn.textContent = "View";

        const removeBtn = document.createElement("button");
        removeBtn.type = "button";
        removeBtn.className = "btn btn-danger";
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", function () {
            toggleWishlist(product.id);
            render();
        });

        actions.appendChild(addBtn);
        actions.appendChild(viewBtn);
        actions.appendChild(removeBtn);

        row.appendChild(img);
        row.appendChild(info);
        row.appendChild(actions);

        return row;
    }

    function render() {
        const ids = getWishlist();
        wrap.innerHTML = "";

        if (!ids.length) {
            wrap.innerHTML =
                '<div class="empty-state" style="background:#fff; border-radius:12px;">' +
                '<div class="empty-icon">♡</div>' +
                "<h2>Your wishlist is empty</h2>" +
                "<p>Save the products you love and find them here.</p>" +
                '<a href="search.html" class="btn btn-primary">Browse Products</a>' +
                "</div>";
            return;
        }

        ids.forEach(function (id) {
            const product = getProduct(id);
            if (product) wrap.appendChild(createWishlistRow(product));
        });
    }

    render();
})();
