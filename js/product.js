// ============================================================
// VR-TECH - Product Details Page Logic
// Reads ?id= from the URL, renders gallery, options, actions,
// and related products.
// ============================================================

(function () {
    const params = new URLSearchParams(window.location.search);
    const productId = Number(params.get("id"));
    const product = getProduct(productId);

    const notFound = document.getElementById("product-not-found");
    const content = document.getElementById("product-content");

    if (!product) {
        if (notFound) notFound.style.display = "block";
        document.title = "Product not found - VR-TECH";
        return;
    }

    document.title = product.name + " - VR-TECH";
    if (content) content.style.display = "block";

    // ---------- Local state ----------
    const gallery = product.gallery && product.gallery.length ? product.gallery : [product.image];
    let galleryIndex = 0;
    let selectedColor = (product.colors || [])[0] || null;
    let selectedVariant = (product.variants || [])[0] || null;
    let qty = 1;

    // ---------- Breadcrumb ----------
    const categoryLink = document.getElementById("breadcrumb-category");
    if (categoryLink) {
        categoryLink.href = CATEGORY_PAGES[product.category] || "search.html";
        categoryLink.textContent = getCategoryLabel(product.category);
    }
    const crumbName = document.getElementById("breadcrumb-name");
    if (crumbName) crumbName.textContent = product.name;

    // ---------- Gallery ----------
    const mainImg = document.getElementById("gallery-main-img");
    const thumbsWrap = document.getElementById("gallery-thumbs");
    const prevBtn = document.getElementById("gallery-prev");
    const nextBtn = document.getElementById("gallery-next");

    function setGalleryImage(index) {
        galleryIndex = index;
        mainImg.src = gallery[index];
        mainImg.alt = product.name + " image " + (index + 1);
        mainImg.style.opacity = 0;
        setTimeout(function () { mainImg.style.opacity = 1; }, 60);

        thumbsWrap.querySelectorAll("button").forEach(function (thumb, i) {
            thumb.classList.toggle("active", i === index);
        });
    }

    gallery.forEach(function (src, index) {
        const thumb = document.createElement("button");
        thumb.type = "button";
        thumb.setAttribute("aria-label", "Show image " + (index + 1));

        const img = document.createElement("img");
        img.src = src;
        img.alt = "";
        thumb.appendChild(img);

        thumb.addEventListener("click", function () { setGalleryImage(index); });
        thumbsWrap.appendChild(thumb);
    });

    prevBtn.addEventListener("click", function () {
        setGalleryImage((galleryIndex - 1 + gallery.length) % gallery.length);
    });
    nextBtn.addEventListener("click", function () {
        setGalleryImage((galleryIndex + 1) % gallery.length);
    });

    setGalleryImage(0);

    // ---------- Details ----------
    document.getElementById("p-name").textContent = product.name;
    document.getElementById("p-brand").textContent = product.brand;
    document.getElementById("p-rating").textContent =
        ratingStars(product.rating) + "  " + product.rating.toFixed(1);

    document.getElementById("p-price").textContent = formatPrice(product.price);

    const oldPrice = document.getElementById("p-old-price");
    if (product.oldPrice) {
        oldPrice.style.display = "inline";
        oldPrice.textContent = formatPrice(product.oldPrice);
    }

    const delivery = document.getElementById("p-delivery");
    delivery.textContent = product.price >= 50000
        ? "Free delivery"
        : "Delivery charges ₹99 · Free delivery above ₹50,000";

    // ---------- Color chips ----------
    const colorChips = document.getElementById("color-chips");
    if (product.colors && product.colors.length) {
        product.colors.forEach(function (color) {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "chip";
            chip.innerHTML = '<span class="color-dot"></span>' + color;
            chip.querySelector(".color-dot").style.background = color;
            chip.addEventListener("click", function () {
                colorChips.querySelectorAll(".chip").forEach(function (c) {
                    c.classList.remove("active");
                });
                chip.classList.add("active");
                selectedColor = color;
            });
            if (color === selectedColor) chip.classList.add("active");
            colorChips.appendChild(chip);
        });
    } else {
        document.getElementById("color-section").style.display = "none";
    }

    // ---------- Variant chips ----------
    const variantChips = document.getElementById("variant-chips");
    if (product.variants && product.variants.length) {
        product.variants.forEach(function (variant) {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.className = "chip";
            chip.textContent = variant;
            chip.addEventListener("click", function () {
                variantChips.querySelectorAll(".chip").forEach(function (c) {
                    c.classList.remove("active");
                });
                chip.classList.add("active");
                selectedVariant = variant;
            });
            if (variant === selectedVariant) chip.classList.add("active");
            variantChips.appendChild(chip);
        });
    } else {
        document.getElementById("variant-section").style.display = "none";
    }

    // ---------- Quantity ----------
    const qtyInput = document.getElementById("qty-input");
    document.getElementById("qty-minus").addEventListener("click", function () {
        qty = Math.max(1, qty - 1);
        qtyInput.value = qty;
    });
    document.getElementById("qty-plus").addEventListener("click", function () {
        qty = Math.min(99, qty + 1);
        qtyInput.value = qty;
    });
    qtyInput.addEventListener("change", function () {
        qty = Math.min(99, Math.max(1, Number(qtyInput.value) || 1));
        qtyInput.value = qty;
    });

    // ---------- Description ----------
    const desc = document.getElementById("p-description");
    const li = document.createElement("li");
    li.textContent = product.description || "";
    desc.appendChild(li);

    if (product.specs && product.specs.length) {
        const specsHeading = document.createElement("li");
        specsHeading.style.fontWeight = "bold";
        specsHeading.textContent = "Specifications:";
        desc.appendChild(specsHeading);
        product.specs.forEach(function (pair) {
            const row = document.createElement("li");
            row.textContent = pair[0] + ": " + pair[1];
            desc.appendChild(row);
        });
    }

    // ---------- Actions ----------
    const wishlistBtn = document.getElementById("wishlist-toggle");
    function refreshWishlistButton() {
        const inList = isInWishlist(product.id);
        wishlistBtn.classList.toggle("active", inList);
        wishlistBtn.innerHTML = (inList ? "♥" : "♡") + " Wishlist";
    }
    refreshWishlistButton();
    wishlistBtn.addEventListener("click", function () {
        toggleWishlist(product.id);
        refreshWishlistButton();
    });

    document.getElementById("add-to-cart").addEventListener("click", function () {
        addToCart(product.id, qty);
    });

    document.getElementById("buy-now").addEventListener("click", function () {
        if (!requireLogin()) return;
        setLS(LS_KEYS.buyNow, { id: product.id, qty: qty });
        location.href = "checkout.html?mode=buynow";
    });

    // ---------- Related products ----------
    const relatedGrid = document.getElementById("related-grid");
    if (relatedGrid) {
        const related = PRODUCTS.filter(function (p) {
            return p.category === product.category && p.id !== product.id;
        }).slice(0, 5);

        related.forEach(function (item) {
            relatedGrid.appendChild(createProductCard(item));
        });
    }
})();
