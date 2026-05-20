const whatsappPhone = "56975838661";

const products = [
    {
        id: "burger-garbanzos",
        name: "Burger de garbanzos",
        category: "salado",
        collection: "rapido",
        tag: "Favorito",
        tone: "leaf",
        price: 5900,
        shortLabel: "Burger verde",
        summary: "Pan artesanal, medallon casero, salsa de ajo tostado y vegetales frescos.",
        description: "Ideal para almuerzos o pedidos individuales con perfil sabroso y abundante.",
        image: "assets/products/burger-garbanzos.svg"
    },
    {
        id: "empanadas-pino",
        name: "Empanadas veganas x4",
        category: "salado",
        collection: "compartir",
        tag: "Horno",
        tone: "gold",
        price: 6900,
        shortLabel: "Pino vegetal",
        summary: "Masa dorada con relleno especiado estilo casero.",
        description: "Buena opcion para colaciones, picoteos o pedidos por encargo.",
        image: "assets/products/empanadas-pino.svg"
    },
    {
        id: "wrap-falafel",
        name: "Wrap de falafel fresco",
        category: "salado",
        collection: "rapido",
        tag: "Ligero",
        tone: "mint",
        price: 5200,
        shortLabel: "Wrap fresco",
        summary: "Falafel, hummus, hojas verdes y salsa cremosa en tortilla suave.",
        description: "Pensado para una alternativa fresca, portable y de salida rapida.",
        image: "assets/products/wrap-falafel.svg"
    },
    {
        id: "lasana-verduras",
        name: "Lasana de verduras",
        category: "salado",
        collection: "especial",
        tag: "Familiar",
        tone: "earth",
        price: 7900,
        shortLabel: "Horno casero",
        summary: "Capas de verduras asadas, salsa de tomate y bechamel vegetal.",
        description: "Una preparacion contundente para pedidos especiales o menu del dia.",
        image: "assets/products/lasana-verduras.svg"
    },
    {
        id: "brownie-cacao",
        name: "Brownie cacao 70%",
        category: "dulce",
        collection: "postre",
        tag: "Dulce",
        tone: "earth",
        price: 3200,
        shortLabel: "Chocolate intenso",
        summary: "Textura humeda, cacao oscuro y terminacion suave.",
        description: "Perfecto para complementar combos o sumar algo dulce al pedido.",
        image: "assets/products/brownie-cacao.svg"
    },
    {
        id: "tarta-limon",
        name: "Tarta de limon",
        category: "dulce",
        collection: "postre",
        tag: "Postre",
        tone: "mint",
        price: 3500,
        shortLabel: "Cremosa y citrica",
        summary: "Base crocante con relleno vegetal de limon y toque fresco.",
        description: "Pensada para vitrinas o pedidos con una nota mas delicada.",
        image: "assets/products/tarta-limon.svg"
    },
    {
        id: "combo-brunch",
        name: "Combo brunch vegan",
        category: "combos",
        collection: "especial",
        tag: "Combo",
        tone: "gold",
        price: 10900,
        shortLabel: "Brunch completo",
        summary: "Opcion armada con salado, dulce y bebestible vegetal.",
        description: "Un ticket mas alto para regalos, eventos pequenos o fines de semana.",
        image: "assets/products/combo-brunch.svg"
    },
    {
        id: "box-picoteo",
        name: "Box picoteo vegano",
        category: "combos",
        collection: "compartir",
        tag: "Para compartir",
        tone: "leaf",
        price: 15900,
        shortLabel: "Tabla vegetal",
        summary: "Mix salado listo para reuniones, celebraciones o pedidos grupales.",
        description: "Buena pieza para destacar encargos y reuniones con varias personas.",
        image: "assets/products/box-picoteo.svg"
    }
];

const categoryFilters = [
    { id: "all", label: "Todos" },
    { id: "salado", label: "Salados" },
    { id: "dulce", label: "Dulces" },
    { id: "combos", label: "Combos" }
];

const collectionFilters = [
    { id: "all", label: "Cualquier momento" },
    { id: "rapido", label: "Rapidos" },
    { id: "postre", label: "Postres" },
    { id: "compartir", label: "Para compartir" },
    { id: "especial", label: "Especiales" }
];

const currency = new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    maximumFractionDigits: 0
});

const defaultCatalogState = {
    activeCategoryFilter: "all",
    activeCollectionFilter: "all",
    searchQuery: "",
    sortBy: "featured"
};

const state = {
    ...defaultCatalogState,
    cart: loadStorage("yayivegan-cart", []),
    customer: loadStorage("yayivegan-customer", {
        name: "",
        location: "",
        notes: ""
    })
};

const productGrid = document.querySelector("#product-grid");
const filterGroup = document.querySelector("#filter-group");
const sectionFilterGroup = document.querySelector("#section-filter-group");
const searchInput = document.querySelector("#search-input");
const sortSelect = document.querySelector("#sort-select");
const resultsCopy = document.querySelector("#results-copy");
const resetFiltersButton = document.querySelector("#reset-filters");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const cartCount = document.querySelector("#cart-count");
const checkoutButton = document.querySelector("#checkout-button");
const clearCartButton = document.querySelector("#clear-cart");
const customerNameInput = document.querySelector("#customer-name");
const customerLocationInput = document.querySelector("#customer-location");
const customerNotesInput = document.querySelector("#customer-notes");

hydrateCustomerForm();
hydrateCatalogControls();
renderCatalog();
renderCart();

filterGroup.addEventListener("click", (event) => {
    const chip = event.target.closest("button[data-filter]");

    if (!chip) {
        return;
    }

    state.activeCategoryFilter = chip.dataset.filter;
    renderCatalog();
});

sectionFilterGroup.addEventListener("click", (event) => {
    const chip = event.target.closest("button[data-filter]");

    if (!chip) {
        return;
    }

    state.activeCollectionFilter = chip.dataset.filter;
    renderCatalog();
});

searchInput.addEventListener("input", (event) => {
    state.searchQuery = event.target.value;
    renderCatalog();
});

sortSelect.addEventListener("change", (event) => {
    state.sortBy = event.target.value;
    renderCatalog();
});

productGrid.addEventListener("click", (event) => {
    const resetButton = event.target.closest("button[data-reset-products]");

    if (resetButton) {
        resetCatalogControls();
        return;
    }

    const addButton = event.target.closest("button[data-add]");

    if (!addButton) {
        return;
    }

    addToCart(addButton.dataset.add);
});

cartItems.addEventListener("click", (event) => {
    const actionButton = event.target.closest("button[data-action]");

    if (!actionButton) {
        return;
    }

    const { id, action } = actionButton.dataset;

    if (action === "increase") {
        changeQuantity(id, 1);
    }

    if (action === "decrease") {
        changeQuantity(id, -1);
    }
});

[customerNameInput, customerLocationInput, customerNotesInput].forEach((input) => {
    input.addEventListener("input", persistCustomerData);
});

resetFiltersButton.addEventListener("click", resetCatalogControls);
checkoutButton.addEventListener("click", handleCheckout);
clearCartButton.addEventListener("click", () => {
    state.cart = [];
    persistCart();
    renderCart();
});

function hydrateCatalogControls() {
    searchInput.value = state.searchQuery;
    sortSelect.value = state.sortBy;
}

function resetCatalogControls() {
    state.activeCategoryFilter = defaultCatalogState.activeCategoryFilter;
    state.activeCollectionFilter = defaultCatalogState.activeCollectionFilter;
    state.searchQuery = defaultCatalogState.searchQuery;
    state.sortBy = defaultCatalogState.sortBy;
    hydrateCatalogControls();
    renderCatalog();
}

function renderCatalog() {
    renderFilters();
    renderCollectionFilters();
    renderProducts();
    renderResultsCopy();
    renderResetButton();
}

function renderFilters() {
    filterGroup.innerHTML = categoryFilters
        .map(({ id, label }) => {
            const activeClass = id === state.activeCategoryFilter ? "filter-chip is-active" : "filter-chip";
            return `<button class="${activeClass}" type="button" data-filter="${id}">${label}</button>`;
        })
        .join("");
}

function renderCollectionFilters() {
    sectionFilterGroup.innerHTML = collectionFilters
        .map(({ id, label }) => {
            const activeClass = id === state.activeCollectionFilter ? "filter-chip is-active" : "filter-chip";
            return `<button class="${activeClass}" type="button" data-filter="${id}">${label}</button>`;
        })
        .join("");
}

function renderProducts() {
    const filteredProducts = getVisibleProducts();

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `
            <div class="products-empty">
                <strong>No encontramos productos con esos filtros.</strong>
                <p>Prueba otra palabra, cambia el momento o limpia los filtros para volver a ver todo el catalogo.</p>
                <button class="button button-ghost" type="button" data-reset-products>Ver todo el catalogo</button>
            </div>
        `;
        return;
    }

    productGrid.innerHTML = filteredProducts
        .map((product, index) => {
            const style = `style="animation-delay:${index * 80}ms"`;
            const productTone = product.tone === "leaf" ? "leaf" : product.tone;

            return `
                <article class="product-card" data-tone="${productTone}" ${style}>
                    <div class="product-card__media">
                        <img src="${product.image}" alt="${product.name}" loading="lazy">
                        <span class="product-badge">${product.tag}</span>
                        <div class="product-card__overlay">
                            <strong>${product.shortLabel}</strong>
                            <span>${product.summary}</span>
                        </div>
                    </div>
                    <div class="product-body">
                        <div class="product-tags">
                            <span class="product-meta">${getCategoryLabel(product.category)}</span>
                            <span class="product-meta product-meta--soft">${getCollectionLabel(product.collection)}</span>
                        </div>
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <div class="product-footer">
                            <span class="product-price">${currency.format(product.price)}</span>
                            <button type="button" data-add="${product.id}">Agregar</button>
                        </div>
                    </div>
                </article>
            `;
        })
        .join("");
}

function renderResultsCopy() {
    const visibleProducts = getVisibleProducts();

    if (!hasActiveCatalogFilters()) {
        resultsCopy.textContent = `${visibleProducts.length} productos disponibles para pedir hoy.`;
        return;
    }

    const activeLabels = [];

    if (state.activeCategoryFilter !== "all") {
        activeLabels.push(getCategoryLabel(state.activeCategoryFilter));
    }

    if (state.activeCollectionFilter !== "all") {
        activeLabels.push(getCollectionLabel(state.activeCollectionFilter));
    }

    if (state.searchQuery.trim()) {
        activeLabels.push(`"${state.searchQuery.trim()}"`);
    }

    if (state.sortBy !== "featured") {
        activeLabels.push(getSortLabel(state.sortBy));
    }

    resultsCopy.textContent = `Mostrando ${visibleProducts.length} de ${products.length} productos${activeLabels.length ? ` para ${activeLabels.join(" · ")}` : ""}.`;
}

function renderResetButton() {
    const disabled = !hasActiveCatalogFilters();
    resetFiltersButton.disabled = disabled;
    resetFiltersButton.classList.toggle("is-disabled", disabled);
}

function getVisibleProducts() {
    const query = normalizeText(state.searchQuery.trim());

    return sortProducts(
        products
            .filter((product) => state.activeCategoryFilter === "all" || product.category === state.activeCategoryFilter)
            .filter((product) => state.activeCollectionFilter === "all" || product.collection === state.activeCollectionFilter)
            .filter((product) => {
                if (!query) {
                    return true;
                }

                const haystack = normalizeText([
                    product.name,
                    product.shortLabel,
                    product.summary,
                    product.description,
                    product.tag,
                    getCategoryLabel(product.category),
                    getCollectionLabel(product.collection)
                ].join(" "));

                return haystack.includes(query);
            }),
        state.sortBy
    );
}

function sortProducts(items, sortBy) {
    const sortedItems = [...items];

    if (sortBy === "price-asc") {
        sortedItems.sort((left, right) => left.price - right.price);
        return sortedItems;
    }

    if (sortBy === "price-desc") {
        sortedItems.sort((left, right) => right.price - left.price);
        return sortedItems;
    }

    if (sortBy === "name") {
        sortedItems.sort((left, right) => left.name.localeCompare(right.name, "es"));
        return sortedItems;
    }

    return sortedItems;
}

function hasActiveCatalogFilters() {
    return state.activeCategoryFilter !== defaultCatalogState.activeCategoryFilter
        || state.activeCollectionFilter !== defaultCatalogState.activeCollectionFilter
        || state.searchQuery.trim() !== defaultCatalogState.searchQuery
        || state.sortBy !== defaultCatalogState.sortBy;
}

function renderCart() {
    if (state.cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <strong>Tu carrito esta vacio.</strong>
                <p>Agrega productos del catalogo para preparar el mensaje de compra.</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = state.cart
            .map((item) => {
                const product = findProduct(item.id);
                const subtotal = product.price * item.quantity;

                return `
                    <article class="cart-item">
                        <div class="cart-item__content">
                            <strong>${product.name}</strong>
                            <div class="cart-item__price">${currency.format(product.price)} c/u</div>
                        </div>
                        <div class="qty-controls" aria-label="Ajustar cantidad">
                            <button class="qty-button" type="button" data-action="decrease" data-id="${item.id}" aria-label="Quitar una unidad">-</button>
                            <span class="qty-value">${item.quantity}</span>
                            <button class="qty-button" type="button" data-action="increase" data-id="${item.id}" aria-label="Agregar una unidad">+</button>
                        </div>
                        <div class="cart-item__subtotal">${currency.format(subtotal)}</div>
                    </article>
                `;
            })
            .join("");
    }

    cartTotal.textContent = currency.format(getCartTotal());
    cartCount.textContent = `${getItemCount()} item${getItemCount() === 1 ? "" : "s"}`;
    checkoutButton.disabled = state.cart.length === 0;
    checkoutButton.classList.toggle("is-disabled", state.cart.length === 0);
}

function addToCart(productId) {
    const existingItem = state.cart.find((item) => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({ id: productId, quantity: 1 });
    }

    persistCart();
    renderCart();
}

function changeQuantity(productId, delta) {
    state.cart = state.cart
        .map((item) => {
            if (item.id !== productId) {
                return item;
            }

            return {
                ...item,
                quantity: item.quantity + delta
            };
        })
        .filter((item) => item.quantity > 0);

    persistCart();
    renderCart();
}

function handleCheckout() {
    if (state.cart.length === 0) {
        return;
    }

    persistCustomerData();

    const message = buildWhatsappMessage();
    const url = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener");
}

function buildWhatsappMessage() {
    const lines = [
        "Hola Yayi Vegan, quiero hacer este pedido:",
        ""
    ];

    state.cart.forEach((item) => {
        const product = findProduct(item.id);
        const subtotal = product.price * item.quantity;
        lines.push(`- ${item.quantity} x ${product.name} (${currency.format(subtotal)})`);
    });

    lines.push("");
    lines.push(`Subtotal: ${currency.format(getCartTotal())}`);

    if (state.customer.name.trim()) {
        lines.push(`Nombre: ${state.customer.name.trim()}`);
    }

    if (state.customer.location.trim()) {
        lines.push(`Comuna o sector: ${state.customer.location.trim()}`);
    }

    if (state.customer.notes.trim()) {
        lines.push(`Comentarios: ${state.customer.notes.trim()}`);
    }

    lines.push("");
    lines.push("Vi el catalogo web y me gustaria coordinar disponibilidad y entrega.");

    return lines.join("\n");
}

function persistCustomerData() {
    state.customer = {
        name: customerNameInput.value,
        location: customerLocationInput.value,
        notes: customerNotesInput.value
    };

    localStorage.setItem("yayivegan-customer", JSON.stringify(state.customer));
}

function hydrateCustomerForm() {
    customerNameInput.value = state.customer.name;
    customerLocationInput.value = state.customer.location;
    customerNotesInput.value = state.customer.notes;
}

function persistCart() {
    localStorage.setItem("yayivegan-cart", JSON.stringify(state.cart));
}

function getCartTotal() {
    return state.cart.reduce((total, item) => {
        const product = findProduct(item.id);
        return total + product.price * item.quantity;
    }, 0);
}

function getItemCount() {
    return state.cart.reduce((count, item) => count + item.quantity, 0);
}

function findProduct(productId) {
    return products.find((product) => product.id === productId);
}

function getCategoryLabel(category) {
    if (category === "salado") {
        return "Salado";
    }

    if (category === "dulce") {
        return "Dulce";
    }

    return "Combo";
}

function getCollectionLabel(collection) {
    if (collection === "rapido") {
        return "Rapido";
    }

    if (collection === "postre") {
        return "Postre";
    }

    if (collection === "compartir") {
        return "Para compartir";
    }

    return "Especial";
}

function getSortLabel(sortBy) {
    if (sortBy === "price-asc") {
        return "precio ascendente";
    }

    if (sortBy === "price-desc") {
        return "precio descendente";
    }

    if (sortBy === "name") {
        return "nombre";
    }

    return "recomendados";
}

function normalizeText(value) {
    return value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function loadStorage(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch {
        return fallback;
    }
}