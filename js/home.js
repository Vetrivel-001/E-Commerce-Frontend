// ============================================================
// VR-TECH - Home Page Logic
// Renders each category shelf from the shared product data and
// live-filters the shelves from the search box.
// ============================================================

function renderHomeShelves() {
    const containers = document.querySelectorAll(".pbunch[data-category]");

    containers.forEach(function (container) {
        const attr = container.getAttribute("data-category");
        const key = CATEGORY_KEYS.find(function (k) { return k.toLowerCase() === attr.toLowerCase(); });
        if (!key) return;
        const products = PRODUCTS.filter(function (p) { return p.category === key; });

        products.forEach(function (product) {
            container.appendChild(createProductCard(product));
        });
    });
}

try {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", renderHomeShelves);
    } else {
        renderHomeShelves();
    }
} catch (error) {
    console.error("[home.js] render failed:", error);
}

// Live shelf filter: hide/show whole category shelves while typing.
window.handleSearchInput = function (query) {
    const q = (query || "").trim().toLowerCase();
    document.querySelectorAll(".pro-bunch").forEach(function (shelf) {
        const container = shelf.querySelector(".pbunch[data-category]");
        const title = shelf.querySelector(".models");
        if (!container || !title) return;

        const attr = container.getAttribute("data-category");
        const key = CATEGORY_KEYS.find(function (k) { return k.toLowerCase() === attr.toLowerCase(); });
        const hits = key
            ? PRODUCTS.filter(function (p) {
                  return p.category === key && (p.name + " " + p.brand).toLowerCase().includes(q);
              })
            : [];
        const matches = !q || hits.length > 0;
        shelf.style.display = matches ? "" : "none";

        if (title && !q) title.textContent = title.textContent.replace(/\s*\(\d+\)$/, "");
        if (title && q && key) title.textContent = title.textContent.replace(/\s*\(\d+\)$/, "") + " (" + hits.length + ")";
    });
};
