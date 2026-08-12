// ============================================================
// VR-TECH - Category Page Logic
// Renders the products of one category, handles the filter
// popup, live search and sorting. Used by all 5 category pages.
// ============================================================

(function () {
    const category = document.body.getAttribute("data-category") || null;
    const grid = document.getElementById("product-grid");
    const resultInfo = document.getElementById("result-info");
    const sortSelect = document.getElementById("sort");
    const noResults = document.getElementById("no-results");
    const popup = document.getElementById("popup");

    if (!grid) return;

    const baseProducts = category
        ? PRODUCTS.filter(function (p) { return p.category === category; })
        : PRODUCTS.slice();

    const state = {
        query: "",
        brand: [],
        price: [],
        rating: [],
        color: [],
        sort: "featured"
    };

    // Read initial query from the URL (?q=...)
    (function () {
        const initialQuery = new URLSearchParams(window.location.search).get("q");
        if (initialQuery) {
            state.query = initialQuery.trim();
            const sr = document.getElementById("sr");
            if (sr) sr.value = state.query;
        }
    })();

    // ---------- Filter option builders ----------
    function uniqueValues(extract) {
        const values = [];
        baseProducts.forEach(function (p) {
            extract(p).forEach(function (value) {
                if (values.indexOf(value) === -1) values.push(value);
            });
        });
        return values;
    }

    function buildOptionRow(className, value, label) {
        const row = document.createElement("div");
        row.className = className;

        const input = document.createElement("input");
        input.type = "checkbox";
        input.value = value;

        const labelEl = document.createElement("label");
        labelEl.textContent = label;

        row.appendChild(input);
        row.appendChild(labelEl);
        return row;
    }

    function buildFilterPanels() {
        const brandsPanel = document.getElementById("brands_type");
        const pricesPanel = document.getElementById("Price_type");
        const ratingsPanel = document.getElementById("Ratings_type");
        const colorsPanel = document.getElementById("color_type");

        addPanelTitle(brandsPanel, "Brands");
        uniqueValues(function (p) { return [p.brand]; }).forEach(function (brand) {
            brandsPanel.appendChild(buildOptionRow("brand", brand, brand));
        });

        addPanelTitle(pricesPanel, "Price");
        PRICE_RANGES.forEach(function (range, index) {
            pricesPanel.appendChild(buildOptionRow("pr_ice", String(index), range.label));
        });

        addPanelTitle(ratingsPanel, "Ratings");
        RATING_OPTIONS.forEach(function (option) {
            ratingsPanel.appendChild(buildOptionRow("rating", String(option.value), option.label));
        });

        addPanelTitle(colorsPanel, "Colors");
        uniqueValues(function (p) { return p.colors || []; }).forEach(function (color) {
            colorsPanel.appendChild(buildOptionRow("color", color, color));
        });
    }

    function addPanelTitle(panel, text) {
        const title = document.createElement("p");
        title.className = "detl-title";
        title.textContent = text;
        panel.appendChild(title);
    }

    // ---------- Filtering ----------
    function matches(p) {
        const query = state.query.toLowerCase();

        if (query && (p.name + " " + p.brand).toLowerCase().indexOf(query) === -1) return false;
        if (state.brand.length && state.brand.indexOf(p.brand) === -1) return false;

        if (state.price.length) {
            const inRange = state.price.some(function (index) {
                const range = PRICE_RANGES[Number(index)];
                return range && p.price >= range.min && p.price <= range.max;
            });
            if (!inRange) return false;
        }

        if (state.rating.length) {
            const meets = state.rating.some(function (min) {
                return p.rating >= Number(min);
            });
            if (!meets) return false;
        }

        if (state.color.length) {
            const colors = p.colors || [];
            const hasColor = colors.some(function (c) {
                return state.color.indexOf(c) !== -1;
            });
            if (!hasColor) return false;
        }

        return true;
    }

    function sortProducts(list) {
        const sorted = list.slice();
        switch (state.sort) {
            case "price-asc":
                sorted.sort(function (a, b) { return a.price - b.price; });
                break;
            case "price-desc":
                sorted.sort(function (a, b) { return b.price - a.price; });
                break;
            case "rating":
                sorted.sort(function (a, b) { return b.rating - a.rating; });
                break;
        }
        return sorted;
    }

    function render() {
        const visible = sortProducts(baseProducts.filter(matches));

        grid.innerHTML = "";
        visible.forEach(function (product) {
            grid.appendChild(createProductCard(product));
        });

        resultInfo.textContent = visible.length + " product" + (visible.length === 1 ? "" : "s") +
            (state.query ? ' for "' + state.query + '"' : "");
        noResults.style.display = visible.length ? "none" : "block";
    }

    // ---------- Popup interactions ----------
    function openPopup() {
        popup.classList.add("show");
        document.body.classList.add("no-scroll");
    }

    function closePopup() {
        popup.classList.remove("show");
        document.body.classList.remove("no-scroll");
    }

    function readFilters() {
        state.brand = readChecked("brands_type");
        state.price = readChecked("Price_type");
        state.rating = readChecked("Ratings_type");
        state.color = readChecked("color_type");
    }

    function readChecked(panelId) {
        const values = [];
        document.querySelectorAll("#" + panelId + " input[type=checkbox]:checked").forEach(function (box) {
            values.push(box.value);
        });
        return values;
    }

    function clearFilters() {
        document.querySelectorAll("#category-details input[type=checkbox]").forEach(function (box) {
            box.checked = false;
        });
        state.brand = [];
        state.price = [];
        state.rating = [];
        state.color = [];
        render();
    }

    function initPopup() {
        const filterBtn = document.getElementById("filter-btn");
        const closeBtn = document.getElementById("popup-close-btn");
        const applyBtn = document.getElementById("popup-aply-btn");
        const clearBtn = document.getElementById("clear-filters");
        const list = document.getElementById("cat-list");

        filterBtn.addEventListener("click", openPopup);
        closeBtn.addEventListener("click", closePopup);
        popup.addEventListener("click", function (event) {
            if (event.target === popup) closePopup();
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closePopup();
        });

        applyBtn.addEventListener("click", function () {
            readFilters();
            closePopup();
            render();
        });

        clearBtn.addEventListener("click", clearFilters);

        // Sidebar tabs
        list.querySelectorAll("li").forEach(function (tab) {
            tab.addEventListener("click", function () {
                list.querySelectorAll("li").forEach(function (t) {
                    t.classList.remove("active");
                });
                tab.classList.add("active");

                const key = tab.getAttribute("data-filter");
                document.querySelectorAll("#category-details .type").forEach(function (panel) {
                    panel.style.display = "none";
                });
                const target = {
                    brand: "brands_type",
                    price: "Price_type",
                    rating: "Ratings_type",
                    color: "color_type"
                }[key];
                const panel = document.getElementById(target);
                if (panel) panel.style.display = "block";
            });
        });
    }

    // ---------- Init ----------
    sortSelect.addEventListener("change", function () {
        state.sort = sortSelect.value;
        render();
    });

    // Live search from the header input (wired by app.js)
    window.handleSearchInput = function (query) {
        state.query = (query || "").trim();
        render();
    };

    buildFilterPanels();
    initPopup();
    render();
})();
