/**
 * Sri Lakshmi Kirana Store - Frontend JS Logic Engine
 * Optimized for elder accessibility, high-contrast touches, AI slip simulation, and WhatsApp ordering.
 */

// Global Application State Engine
let appState = {
    cart: [],
    activeTab: 'home',
    selectedCategory: 'all',
    ordersHistory: []
};

// Document Loaded Lifecycle Trigger
document.addEventListener('DOMContentLoaded', () => {
    // Attempt local storage sync if any
    try {
        const savedCart = localStorage.getItem('slk_cart');
        if (savedCart) appState.cart = JSON.parse(savedCart);
        
        const savedOrders = localStorage.getItem('slk_orders');
        if (savedOrders) appState.ordersHistory = JSON.parse(savedOrders);

        const isDark = localStorage.getItem('slk_theme') === 'dark';
        if (isDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.getElementById('theme-icon').textContent = '☀️';
        }
    } catch (e) {
        console.warn("Storage sync skipped", e);
    }

    // Initialize all custom dynamic blocks
    renderFestivalBanners();
    renderCategoriesScroller();
    renderFullCategoryPills();
    renderMostBoughtProducts();
    renderMonthlyCombos();
    renderDailyEssentials();
    renderVillageReviews();
    renderCategoryFilteredProducts();
    updateCartDOM();
    renderOrdersTracker();
});

/* --- Global Tab Navigator System --- */
function switchTab(targetViewId) {
    appState.activeTab = targetViewId;

    // Toggle active classes on view tags
    const allViews = document.querySelectorAll('.app-view');
    allViews.forEach(v => v.classList.remove('active-view'));

    const targetElem = document.getElementById(`view-${targetViewId}`);
    if (targetElem) {
        targetElem.classList.add('active-view');
    }

    // Update bottom tabs highlights
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(t => t.classList.remove('active'));

    const activeTabBtn = document.getElementById(`tab-btn-${targetViewId}`);
    if (activeTabBtn) activeTabBtn.classList.add('active');

    // Scroll to top cleanly for elderly familiarity
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Refresh specific DOM targets
    if (targetViewId === 'cart') updateCartDOM();
    if (targetViewId === 'orders') renderOrdersTracker();
}

/* --- Dark Mode Switcher --- */
function toggleDarkMode() {
    const root = document.documentElement;
    const currentTheme = root.getAttribute('data-theme');
    const themeIcon = document.getElementById('theme-icon');

    if (currentTheme === 'dark') {
        root.removeAttribute('data-theme');
        themeIcon.textContent = '🌙';
        localStorage.setItem('slk_theme', 'light');
        triggerToast("సాధారణ వెలుతురు మోడ్ (Light Mode)");
    } else {
        root.setAttribute('data-theme', 'dark');
        themeIcon.textContent = '☀️';
        localStorage.setItem('slk_theme', 'dark');
        triggerToast("చీకటి మోడ్ ఆన్ చేయబడింది (Dark Mode)");
    }
}

/* --- Feedback Toast system --- */
function triggerToast(messageStr) {
    const toast = document.getElementById('feedback-toast');
    if (!toast) return;

    toast.textContent = messageStr;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

/* --- Component Renderers --- */
function renderFestivalBanners() {
    const container = document.getElementById('festival-banners-container');
    if (!container) return;

    let html = '';
    VILLAGE_DATA.banners.forEach(b => {
        html += `
            <div class="festival-banner" onclick="switchTab('categories')">
                <img src="${b.image}" alt="${b.titleEn}" class="festival-banner-img" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'">
                <div class="festival-overlay">
                    <span class="festival-tag">${b.tag}</span>
                    <h3 class="festival-title">${b.titleTe}</h3>
                    <p class="festival-desc">${b.descTe} | ${b.descEn}</p>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

function renderCategoriesScroller() {
    const scroller = document.getElementById('home-categories-scroller');
    if (!scroller) return;

    let html = '';
    VILLAGE_DATA.categories.forEach(c => {
        html += `
            <div class="category-pill" onclick="filterByCategory('${c.id}')">
                <span>${c.icon}</span>
                <span>${c.nameTe}</span>
            </div>
        `;
    });
    scroller.innerHTML = html;
}

function renderFullCategoryPills() {
    const container = document.getElementById('full-categories-pills');
    if (!container) return;

    let html = '';
    VILLAGE_DATA.categories.forEach(c => {
        const isSelected = appState.selectedCategory === c.id ? 'active' : '';
        html += `
            <div class="category-pill ${isSelected}" onclick="filterByCategory('${c.id}')">
                <span>${c.icon}</span>
                <span>${c.nameTe}</span>
            </div>
        `;
    });
    container.innerHTML = html;
}

function filterByCategory(catId) {
    appState.selectedCategory = catId;
    renderFullCategoryPills();
    renderCategoryFilteredProducts();
    switchTab('categories');
}

/* --- Universal Product Card Template Engine --- */
function createProductCardHTML(product) {
    // Determine existing item quantity in active shopping cart array
    const cartItem = appState.cart.find(item => item.id === product.id);
    const itemQty = cartItem ? cartItem.qty : 0;

    let actionHTML = '';
    if (itemQty > 0) {
        actionHTML = `
            <div class="qty-control-wrapper">
                <button class="qty-btn" onclick="updateItemQuantity('${product.id}', -1, event)">−</button>
                <span class="qty-val">${itemQty}</span>
                <button class="qty-btn" onclick="updateItemQuantity('${product.id}', 1, event)">+</button>
            </div>
        `;
    } else {
        actionHTML = `
            <button class="btn-add-big" onclick="addItemToCart('${product.id}', event)">
                <span>సరుకు కలుపు (Add)</span>
                <span style="font-size:1.2rem;">+</span>
            </button>
        `;
    }

    const badgeHTML = product.badge ? `<span class="discount-badge">${product.badge}</span>` : '';

    return `
        <div class="product-card" onclick="viewProductDetailsSimulation('${product.id}')">
            <div class="product-img-frame">
                ${badgeHTML}
                <img src="${product.img}" alt="${product.nameEn}" class="product-img" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80'">
            </div>
            <div class="product-info">
                <div class="product-titles">
                    <h4 class="product-name-te">${product.nameTe}</h4>
                    <span class="product-name-en">${product.nameEn}</span>
                </div>
                
                <span class="product-unit">${product.unit}</span>
                
                <div class="product-price-row">
                    <span class="price-main">₹${product.price}</span>
                    ${product.oldPrice ? `<span class="price-old">₹${product.oldPrice}</span>` : ''}
                </div>

                <div class="product-actions" onclick="event.stopPropagation()">
                    ${actionHTML}
                </div>
            </div>
        </div>
    `;
}

function renderMostBoughtProducts() {
    const grid = document.getElementById('most-bought-grid');
    if (!grid) return;

    const filtered = VILLAGE_DATA.products.filter(p => p.mostBought);
    grid.innerHTML = filtered.map(p => createProductCardHTML(p)).join('');
}

function renderDailyEssentials() {
    const grid = document.getElementById('essentials-grid');
    if (!grid) return;

    const filtered = VILLAGE_DATA.products.filter(p => p.isEssential);
    grid.innerHTML = filtered.map(p => createProductCardHTML(p)).join('');
}

function renderCategoryFilteredProducts() {
    const grid = document.getElementById('category-products-grid');
    if (!grid) return;

    let targetArray = VILLAGE_DATA.products;
    if (appState.selectedCategory !== 'all') {
        targetArray = VILLAGE_DATA.products.filter(p => p.category === appState.selectedCategory);
    }

    if (targetArray.length === 0) {
        grid.innerHTML = `<div style="grid-column:span 2; padding:30px; text-align:center; color:var(--text-muted);">ఈ రకంలో సరుకులు అందుబాటులో లేవు.</div>`;
        return;
    }

    grid.innerHTML = targetArray.map(p => createProductCardHTML(p)).join('');
}

/* --- Monthly Family Combo Packs Engine --- */
function renderMonthlyCombos() {
    const container = document.getElementById('monthly-combos-container');
    if (!container) return;

    let html = '';
    VILLAGE_DATA.monthlyCombos.forEach(cb => {
        const itemPills = cb.items.map(it => `<li>${it}</li>`).join('');
        html += `
            <div class="combo-card">
                <div class="combo-header">
                    <h3 class="combo-title">${cb.nameTe}</h3>
                    <span class="combo-badge">${cb.badge}</span>
                </div>
                
                <ul class="combo-items-list">
                    ${itemPills}
                </ul>

                <div class="combo-footer">
                    <div>
                        <span style="font-size:0.8rem; color:var(--text-muted); display:block;">కాంబో ధర:</span>
                        <strong style="color:var(--secondary); font-size:1.35rem;">₹${cb.price}</strong>
                        <span style="text-decoration:line-through; font-size:0.85rem; color:var(--text-muted); margin-left:6px;">₹${cb.oldPrice}</span>
                    </div>

                    <button class="btn-add-big" style="width:auto; padding:8px 16px; font-size:0.95rem;" onclick="addMonthlyComboToCart('${cb.id}')">
                        <span>ఈ ప్యాక్ కొను (Add Kit)</span>
                    </button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

function addMonthlyComboToCart(comboId) {
    const comboObj = VILLAGE_DATA.monthlyCombos.find(c => c.id === comboId);
    if (!comboObj) return;

    // Check if combo pseudo product exists in catalog, otherwise synthesize a special item entry
    let mockComboProd = VILLAGE_DATA.products.find(p => p.id === comboId);
    if (!mockComboProd) {
        mockComboProd = {
            id: comboId,
            nameTe: comboObj.nameTe,
            nameEn: "Family Complete Kirana Pack",
            price: comboObj.price,
            unit: "పూర్తి ప్యాక్ (Combo Pack)",
            img: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?auto=format&fit=crop&w=400&q=80"
        };
        // Safely push to product lookup array runtime
        VILLAGE_DATA.products.push(mockComboProd);
    }

    addItemToCart(comboId, null);
    triggerToast("నెలవారీ ప్యాక్ బుట్టకు చేరింది! (Combo Added)");
    switchTab('cart');
}

/* --- Customer Reviews Population --- */
function renderVillageReviews() {
    const container = document.getElementById('village-reviews-container');
    if (!container) return;

    let html = '';
    VILLAGE_DATA.reviews.forEach(rv => {
        html += `
            <div class="villager-review">
                <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                    <strong style="color:var(--primary-dark);">${rv.villager}</strong>
                    <span style="font-size:0.8rem; background:var(--bg-main); padding:1px 6px; border-radius:4px;">📍 ${rv.area}</span>
                </div>
                <p style="font-size:0.95rem; color:var(--text-muted); font-style:italic;">"${rv.text}"</p>
                <div style="color:var(--accent); font-size:0.85rem; margin-top:4px;">★★★★★ (నమ్మకమైన కస్టమర్)</div>
            </div>
        `;
    });
    container.innerHTML = html;
}

/* --- Detailed Modal Viewer Simulation --- */
function viewProductDetailsSimulation(prodId) {
    const prodObj = VILLAGE_DATA.products.find(p => p.id === prodId);
    if (!prodObj) return;

    const modalBox = document.getElementById('product-modal-injection');
    if (!modalBox) return;

    // Inject rich view layout inside custom overlay
    modalBox.innerHTML = `
        <div class="product-detail-view">
            <div style="position:relative; height:220px; background:#f1f5f9;">
                <img src="${prodObj.img}" style="width:100%; height:100%; object-fit:cover;" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80'">
                <button onclick="closeProductModal(event)" style="position:absolute; top:12px; right:12px; background:#000; color:#fff; border:none; width:32px; height:32px; border-radius:50%; font-weight:700;">✕</button>
            </div>
            
            <div style="padding:16px;">
                <span style="background:var(--accent-light); color:#a16207; font-size:0.8rem; font-weight:700; padding:2px 8px; border-radius:4px;">${prodObj.badge || 'తాజా సరుకు'}</span>
                <h3 style="font-size:1.4rem; color:var(--text-main); margin-top:6px;">${prodObj.nameTe}</h3>
                <span style="font-size:0.95rem; color:var(--text-muted); display:block; margin-bottom:12px;">${prodObj.nameEn}</span>
                
                <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-main); padding:12px; border-radius:var(--radius-sm); margin-bottom:16px;">
                    <div>
                        <span style="font-size:0.8rem; color:var(--text-muted); display:block;">ప్యాకింగ్ కొలత:</span>
                        <strong style="color:var(--primary); font-size:1.1rem;">${prodObj.unit}</strong>
                    </div>
                    <div>
                        <span style="font-size:0.8rem; color:var(--text-muted); display:block;">ధర (Price):</span>
                        <strong style="color:var(--secondary); font-size:1.35rem;">₹${prodObj.price}</strong>
                    </div>
                </div>

                <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:20px;">
                    గ్రామంలోని ప్రతి కుటుంబానికి సరిపడే అత్యంత నాణ్యమైన సరుకు. కల్తీ లేని అసలైన రుచి మరియు ఆరోగ్యం.
                </p>

                <button class="btn-add-big" style="padding:14px; font-size:1.1rem;" onclick="addItemToCart('${prodObj.id}', event); closeProductModal(event);">
                    <span>ఈ సరుకు బుట్టకు వేయండి (Add to Cart)</span>
                </button>
            </div>
        </div>
    `;

    document.getElementById('product-detail-modal').classList.add('active');
}

function closeProductModal(event) {
    if (event) event.stopPropagation();
    document.getElementById('product-detail-modal').classList.remove('active');
}


/* --- Shopping Cart Engine Core Actions --- */
function addItemToCart(prodId, event) {
    if (event) event.stopPropagation();

    const existing = appState.cart.find(item => item.id === prodId);
    if (existing) {
        existing.qty += 1;
    } else {
        const targetProd = VILLAGE_DATA.products.find(p => p.id === prodId);
        if (targetProd) {
            appState.cart.push({
                id: targetProd.id,
                price: targetProd.price,
                qty: 1
            });
        }
    }

    saveCartState();
    refreshAllProductGrids();
    updateCartDOM();
    triggerToast("సరుకు బుట్టకు చేరింది! (Added)");
}

function updateItemQuantity(prodId, changeDelta, event) {
    if (event) event.stopPropagation();

    const targetIndex = appState.cart.findIndex(item => item.id === prodId);
    if (targetIndex !== -1) {
        appState.cart[targetIndex].qty += changeDelta;
        
        // Remove completely if quantity drops to zero
        if (appState.cart[targetIndex].qty <= 0) {
            appState.cart.splice(targetIndex, 1);
            triggerToast("సరుకు తీసివేయబడింది. (Removed)");
        }
    }

    saveCartState();
    refreshAllProductGrids();
    updateCartDOM();
}

function saveCartState() {
    try {
        localStorage.setItem('slk_cart', JSON.stringify(appState.cart));
    } catch(e) {}
}

function refreshAllProductGrids() {
    // Re-render elements so item quantities update inline perfectly
    renderMostBoughtProducts();
    renderDailyEssentials();
    renderCategoryFilteredProducts();
}

/* --- Cart Tab DOM Population --- */
function updateCartDOM() {
    const bubble = document.getElementById('cart-counter-bubble');
    const emptyState = document.getElementById('cart-empty-state');
    const filledState = document.getElementById('cart-filled-state');
    const itemsListContainer = document.getElementById('cart-items-list');
    const subtotalTxt = document.getElementById('cart-subtotal-val');
    const finalTotalTxt = document.getElementById('cart-final-total');

    // Calculate aggregated parameters
    let totalItemsCount = 0;
    let accumulatedBill = 0;

    appState.cart.forEach(item => {
        totalItemsCount += item.qty;
        accumulatedBill += (item.price * item.qty);
    });

    // Update bottom tab counters
    if (bubble) {
        if (totalItemsCount > 0) {
            bubble.textContent = totalItemsCount;
            bubble.style.display = 'block';
        } else {
            bubble.style.display = 'none';
        }
    }

    if (!itemsListContainer) return;

    if (appState.cart.length === 0) {
        emptyState.style.display = 'block';
        filledState.style.display = 'none';
        return;
    }

    // Populate lines beautifully
    emptyState.style.display = 'none';
    filledState.style.display = 'block';

    let listHTML = '';
    appState.cart.forEach(item => {
        const lookup = VILLAGE_DATA.products.find(p => p.id === item.id);
        if (lookup) {
            listHTML += `
                <div class="cart-item-row">
                    <img src="${lookup.img}" class="cart-row-img" onerror="this.src='https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80'">
                    <div class="cart-row-info">
                        <div class="cart-row-title">${lookup.nameTe}</div>
                        <div class="cart-row-unit">${lookup.unit} | ₹${lookup.price}</div>
                        <div style="display:flex; align-items:center; justify-content:space-between; margin-top:8px;">
                            <strong class="cart-row-price">₹${lookup.price * item.qty}</strong>
                            
                            <div class="qty-control-wrapper" style="width:110px; height:32px;">
                                <button class="qty-btn" style="font-size:1.1rem;" onclick="updateItemQuantity('${item.id}', -1, event)">−</button>
                                <span class="qty-val" style="font-size:0.95rem;">${item.qty}</span>
                                <button class="qty-btn" style="font-size:1.1rem;" onclick="updateItemQuantity('${item.id}', 1, event)">+</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    });

    itemsListContainer.innerHTML = listHTML;
    if (subtotalTxt) subtotalTxt.textContent = `₹${accumulatedBill}`;
    if (finalTotalTxt) finalTotalTxt.textContent = `₹${accumulatedBill}`;
}


/* --- SPECIAL AI FEATURE: SLIP TO CART ENGINE SIMULATION --- */
function openAISlipModal() {
    const overlay = document.getElementById('ai-slip-modal-container');
    if (overlay) {
        overlay.classList.add('active');
        // Reset states
        document.getElementById('simulated-slip-img').style.display = 'none';
        document.getElementById('scan-laser').style.display = 'none';
        document.getElementById('camera-idle-content').style.display = 'block';
        document.getElementById('detected-slip-items-box').style.display = 'none';
    }
}

function closeAISlipModal(event) {
    if (event) event.stopPropagation();
    const overlay = document.getElementById('ai-slip-modal-container');
    if (overlay) overlay.classList.remove('active');
}

function triggerSlipCaptureSimulation() {
    const idleContent = document.getElementById('camera-idle-content');
    const mockImage = document.getElementById('simulated-slip-img');
    const laserBar = document.getElementById('scan-laser');
    const detectedBox = document.getElementById('detected-slip-items-box');
    const rowsInjection = document.getElementById('detected-items-rows');

    // Simulate clicking camera capture sound/vibration layout
    idleContent.style.display = 'none';
    mockImage.style.display = 'block';
    laserBar.style.display = 'block';

    triggerToast("AI కెమెరా చీటీని చదువుతోంది... (Scanning Slip)");

    // Animate laser scanner vertically using standard interval CSS height transformations simulation
    let positionPct = 0;
    let direction = 1;
    const scannerInterval = setInterval(() => {
        positionPct += direction * 4;
        if (positionPct >= 96 || positionPct <= 0) direction *= -1;
        if (laserBar) laserBar.style.top = `${positionPct}%`;
    }, 40);

    // Conclude scanner logic after 2 seconds simulation delay
    setTimeout(() => {
        clearInterval(scannerInterval);
        if (laserBar) laserBar.style.display = 'none';
        
        // Render matched entries extracted brilliantly from the simulated paper slip image
        let itemsSnippet = '';
        VILLAGE_DATA.handwrittenSlipSimulation.forEach(itm => {
            itemsSnippet += `
                <div class="ai-item-row">
                    <div>
                        <strong style="color:var(--text-main); font-size:1.05rem; display:block;">${itm.nameTe}</strong>
                        <span style="font-size:0.8rem; color:var(--text-muted);">గుర్తించిన కొలత: ${itm.qty} ప్యాక్ | ఒక్కో దానికి ₹${itm.price}</span>
                    </div>
                    <strong style="color:var(--secondary); font-size:1.1rem;">₹${itm.price * itm.qty}</strong>
                </div>
            `;
        });

        if (rowsInjection) rowsInjection.innerHTML = itemsSnippet;
        if (detectedBox) {
            detectedBox.style.display = 'block';
            // Scroll internal container into full user focus gracefully
            detectedBox.scrollIntoView({ behavior: 'smooth' });
        }
        triggerToast("5 సరుకులను AI విజయవంతంగా గుర్తించింది! (Slip Detected)");
    }, 1800);
}

function confirmSlipItemsToCart() {
    // Add mapped virtual payload straight to cart storage array
    VILLAGE_DATA.handwrittenSlipSimulation.forEach(simItem => {
        const existingIdx = appState.cart.findIndex(i => i.id === simItem.id);
        if (existingIdx !== -1) {
            appState.cart[existingIdx].qty += simItem.qty;
        } else {
            appState.cart.push({
                id: simItem.id,
                price: simItem.price,
                qty: simItem.qty
            });
        }
    });

    saveCartState();
    refreshAllProductGrids();
    updateCartDOM();

    // Dismiss overlay and navigate layout to cart array immediately
    closeAISlipModal(null);
    switchTab('cart');
    triggerToast("అన్ని సరుకులు బుట్టలో చేర్చబడ్డాయి! (Items Added)");
}


/* --- Extra Feature Handlers --- */
function handleSearch() {
    const query = document.getElementById('main-search-input').value.trim().toLowerCase();
    
    // Switch to categories dynamic full page rendering layout array to highlight matching items
    appState.selectedCategory = 'all';
    renderFullCategoryPills();

    const grid = document.getElementById('category-products-grid');
    if (!grid) return;

    if (query === '') {
        renderCategoryFilteredProducts();
        return;
    }

    const matched = VILLAGE_DATA.products.filter(p => {
        return p.nameTe.toLowerCase().includes(query) || p.nameEn.toLowerCase().includes(query);
    });

    if (matched.length === 0) {
        grid.innerHTML = `<div style="grid-column:span 2; padding:40px; text-align:center; color:var(--text-muted);">"${query}" పేరుతో సరుకులు దొరకలేదు. (No items matched)</div>`;
        return;
    }

    grid.innerHTML = matched.map(p => createProductCardHTML(p)).join('');
    // Switch view focus to view matched elements instantly
    switchTab('categories');
}

function simulateVoiceSearch() {
    // Simulate user speaking native grocery items
    const sampleSpokenWords = ["కంది పప్పు", "Freedom Oil", "Tea powder", "సోనా మసూరి బియ్యం", "సబ్బులు"];
    const randomUtterance = sampleSpokenWords[Math.floor(Math.random() * sampleSpokenWords.length)];
    
    triggerToast(`వాయిస్ కమాండ్ గుర్తించబడింది: "${randomUtterance}"`);

    const inputTag = document.getElementById('main-search-input');
    if (inputTag) {
        inputTag.value = randomUtterance;
        handleSearch();
    }
}

function triggerRepeatOrder() {
    // Check past records or fallback to synthesizing classic village item defaults
    triggerToast("గత ఆర్డర్ సరుకులు బుట్టలోకి లోడ్ అవుతున్నాయి... (Repeating Order)");

    // Inject 3 classic most-bought village choices automatically
    const targetIDs = ["p1", "p3", "p4"];
    targetIDs.forEach(tid => {
        const found = VILLAGE_DATA.products.find(p => p.id === tid);
        if (found) {
            const hasItem = appState.cart.find(c => c.id === tid);
            if (!hasItem) {
                appState.cart.push({ id: found.id, price: found.price, qty: 1 });
            }
        }
    });

    saveCartState();
    refreshAllProductGrids();
    updateCartDOM();

    setTimeout(() => {
        switchTab('cart');
        triggerToast("పాత ఆర్డర్ సరుకులు బుట్టకు చేరాయి!");
    }, 600);
}


/* --- Checkout Submission & Order Tracking Engine --- */
function confirmVillageOrder(event) {
    event.preventDefault();

    if (appState.cart.length === 0) {
        triggerToast("సరుకుల బుట్ట ఖాళీగా ఉంది!");
        return;
    }

    const nameVal = document.getElementById('chk-name').value.trim();
    const phoneVal = document.getElementById('chk-phone').value.trim();
    const streetVal = document.getElementById('chk-street').value.trim();
    const notesVal = document.getElementById('chk-notes').value.trim();

    // Compute metrics
    let orderCost = 0;
    let listNames = [];
    appState.cart.forEach(it => {
        orderCost += (it.price * it.qty);
        const ref = VILLAGE_DATA.products.find(p => p.id === it.id);
        if (ref) listNames.push(`${it.qty}x ${ref.nameTe}`);
    });

    // Generate specific tracker serial
    const randomSerial = Math.floor(1000 + Math.random() * 9000);
    const orderObj = {
        serial: `SLK-${randomSerial}`,
        name: nameVal,
        phone: phoneVal,
        address: streetVal,
        notes: notesVal,
        itemsStr: listNames.join(', '),
        billAmount: orderCost,
        statusTe: "ఆర్డర్ అందింది - సరుకులు ప్యాక్ చేస్తున్నాము",
        statusEn: "Order Received - Counter Pre-Packing active",
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
    };

    // Prepend fresh layout object array record
    appState.ordersHistory.unshift(orderObj);
    try {
        localStorage.setItem('slk_orders', JSON.stringify(appState.ordersHistory));
    } catch(e){}

    // Clear operational basket
    appState.cart = [];
    saveCartState();
    refreshAllProductGrids();
    updateCartDOM();

    // Trigger feedback and present dynamic live updates
    triggerToast("✓ ఆర్డర్ విజయవంతంగా పూర్తయింది! (Order Confirmed)");
    
    // Switch DOM focus straight to Tracker View
    switchTab('orders');
}

function renderOrdersTracker() {
    const wrapper = document.getElementById('orders-tracker-wrapper');
    if (!wrapper) return;

    if (appState.ordersHistory.length === 0) {
        wrapper.innerHTML = `
            <div style="text-align:center; padding:40px 20px; color:var(--text-muted);">
                <div style="font-size:3rem; margin-bottom:12px;">📦</div>
                <p style="font-weight:700; font-size:1.1rem;">ఇంకా ఏ ఆర్డర్లు పెట్టలేదు. (No orders history)</p>
                <p style="font-size:0.85rem; margin-top:6px;">మీరు పెట్టిన ఆర్డర్ల సమాచారం ఇక్కడ కనిపిస్తుంది.</p>
            </div>
        `;
        return;
    }

    let historyHTML = '';
    appState.ordersHistory.forEach((ord, index) => {
        // First top row object highlighted clearly with custom high visibility timeline steps
        const isLatest = index === 0;
        const cardStyle = isLatest ? 'border-left:5px solid var(--primary); background:#fffbeb;' : 'background:var(--bg-card);';
        
        historyHTML += `
            <div style="${cardStyle} border:1px solid var(--border-color); border-radius:var(--radius-md); padding:16px; margin-bottom:16px; box-shadow:var(--shadow-sm);">
                <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--border-color); padding-bottom:10px; margin-bottom:12px;">
                    <div>
                        <strong style="color:var(--primary-dark); font-size:1.1rem;">Order #${ord.serial}</strong>
                        <span style="font-size:0.75rem; color:var(--text-muted); display:block;">సమయం: ${ord.timestamp}</span>
                    </div>
                    <span style="background:var(--primary); color:white; font-size:0.8rem; font-weight:700; padding:2px 8px; border-radius:12px;">
                        క్యాష్ ఆన్ డెలివరీ (COD)
                    </span>
                </div>

                <div style="margin-bottom:12px;">
                    <span style="font-size:0.8rem; color:var(--text-muted); display:block;">ఆర్డర్ సరుకులు:</span>
                    <p style="font-weight:600; font-size:0.95rem; color:var(--text-main);">${ord.itemsStr}</p>
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; background:var(--bg-main); padding:10px; border-radius:var(--radius-sm); margin-bottom:12px;">
                    <span style="font-size:0.85rem; color:var(--text-muted);">ఇచ్చిన చిరునామా: ${ord.address}</span>
                    <strong style="color:var(--secondary); font-size:1.15rem;">₹${ord.billAmount}</strong>
                </div>

                <!-- Custom visual status timeline bar optimized for village elders -->
                <div style="background:#ecfccb; border:1px solid #a3e635; padding:10px 14px; border-radius:var(--radius-sm); display:flex; align-items:center; gap:10px;">
                    <span style="font-size:1.4rem;">🛍️</span>
                    <div>
                        <strong style="color:#15803d; font-size:0.95rem; display:block;">స్థితి: షాపులో సిద్ధమవుతోంది</strong>
                        <span style="font-size:0.8rem; color:#3f6212;">${ord.statusTe}</span>
                    </div>
                </div>

                ${ord.notes ? `<div style="font-size:0.8rem; color:var(--text-muted); margin-top:8px;">గమనిక: "${ord.notes}"</div>` : ''}
            </div>
        `;
    });

    wrapper.innerHTML = historyHTML;
}

/* --- Formatted Direct Store WhatsApp messaging feature --- */
function triggerWhatsAppStoreOrder() {
    if (appState.cart.length === 0) {
        triggerToast("సరుకుల బుట్ట ఖాళీగా ఉంది! (Cart empty)");
        return;
    }

    let textPayload = "నమస్కారం *శ్రీ లక్ష్మీ కిరాణా స్టోర్*, నేను ఆన్‌లైన్ ద్వారా మన ఊరిలో సరుకులను పికప్/డెలివరీ కోసం ఆర్డర్ చేయాలనుకుంటున్నాను:\n\n";
    
    let totalSum = 0;
    appState.cart.forEach((item, index) => {
        const prodObj = VILLAGE_DATA.products.find(p => p.id === item.id);
        if (prodObj) {
            const rowPrice = item.price * item.qty;
            totalSum += rowPrice;
            textPayload += `${index + 1}. ${prodObj.nameTe} (${prodObj.unit}) - ${item.qty} ప్యాక్ x ₹${item.price} = ₹${rowPrice}\n`;
        }
    });

    textPayload += `\n*మొత్తం బిల్లు (Total Payable): ₹${totalSum}*\n\n`;
    textPayload += "దయచేసి సరుకులను ప్యాక్ చేసి సిద్ధంగా ఉంచండి. (Please keep these items packed).";

    const shopMobile = VILLAGE_DATA.phone;
    const directURI = `https://wa.me/${shopMobile}?text=${encodeURIComponent(textPayload)}`;
    
    window.open(directURI, '_blank');
}
