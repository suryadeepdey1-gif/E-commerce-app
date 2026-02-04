// --- COMPLETE CATALOG DATA ---
const packages = [
    { name: "Executive Maintenance", price: 4499, items: ["Synthetic Oil Change", "Oil Filter Replacement", "Brake Pad Cleaning", "Fluid Top-up", "Basic Wash"] },
    { name: "Performance Plus Suite", price: 8999, items: ["Full Synthetic Service", "Air & AC Filter Change", "Throttle Body Cleaning", "Wheel Alignment", "Safety Scan"] },
    { name: "Signature Detailing", price: 12499, items: ["3-Step Machine Polish", "Interior Steam Clean", "Engine Bay Dressing", "Carnauba Wax Sealant", "Leather Care"] },
    { name: "Armor Nano-Ceramic", price: 24999, items: ["Stage 2 Paint Correction", "9H Dual Layer Coating", "Glass Water Repellant", "2-Year Shield Warranty"] }
];

const catalogItems = {
    "Fluids & Lubricants": [
        { name: "Engine Oil", price: 1200, desc: "Premium Synthetic 5W-40" },
        { name: "Coolant", price: 450, desc: "Long-life Radiator Protection" },
        { name: "Brake Fluid", price: 350, desc: "High-boiling Point DOT 4" },
        { name: "Transmission Fluid", price: 1500, desc: "Smooth Shift ATF" },
        { name: "Power Steering Fluid", price: 400, desc: "Anti-wear Protection" },
        { name: "Windshield Washer Fluid", price: 150, desc: "Streak-free Formula" }
    ],
    "Filters": [
        { name: "Oil Filters", price: 300, desc: "High-efficiency Filtration" },
        { name: "Air Filters", price: 550, desc: "Improved Airflow Intake" },
        { name: "Cabin Air Filters", price: 650, desc: "Activated Carbon Tech" },
        { name: "Fuel Filters", price: 800, desc: "Contaminant Removal" }
    ],
    "Mechanical & Parts": [
        { name: "Wiper Blades", price: 900, desc: "All-weather Silicone" },
        { name: "Spark Plugs & Wires", price: 1100, desc: "High-ignition Performance" },
        { name: "Belts & Hoses", price: 2200, desc: "Heavy-duty Rubber" },
        { name: "Lubricants & Greases", price: 400, desc: "Anti-friction Multi-purpose" },
        { name: "Silencer", price: 4500, desc: "Corrosion Resistant Steel" },
        { name: "Underbody Coatings", price: 3500, desc: "Anti-rust Protection" }
    ],
    "Additives & Cleaners": [
        { name: "Fuel System Cleaners", price: 600, desc: "Carbon Deposit Removal" },
        { name: "Engine Oil Additives", price: 750, desc: "Viscosity Stabilizer" },
        { name: "Brake Cleaners", price: 400, desc: "Non-chlorinated Spray" },
        { name: "Choke & Carb Cleaners", price: 350, desc: "Fast-acting Solvent" }
    ],
    "Tools & Accessories": [
        { name: "Microfiber Towels", price: 250, desc: "Scratch-free Drying" },
        { name: "Sponges", price: 100, desc: "Contoured Grip Foam" },
        { name: "Applicator Pads", price: 150, desc: "Soft Foam for Waxing" },
        { name: "Detailing Brushes", price: 500, desc: "Synthetic Soft Bristles" }
    ],
    "Exterior Washing": [
        { name: "Car Wash Soap", price: 600, desc: "High-suds pH Neutral" },
        { name: "Pre-Wash/ Snow Foam", price: 850, desc: "Touchless Dirt Release" }
    ],
    "Surface Prep": [
        { name: "Clay Bars", price: 1200, desc: "Contaminant Removal Tool" },
        { name: "Polishes", price: 1100, desc: "Fine Swirl Correction" }
    ],
    "Protection & Wax": [
        { name: "Car Wax", price: 950, desc: "High-gloss Carnauba" },
        { name: "Paint Sealants", price: 1400, desc: "Synthetic Polymer Shield" },
        { name: "Ceramic Coatings", price: 5500, desc: "Liquid Glass Protection" },
        { name: "Detailing Sprays", price: 700, desc: "Quick Gloss Enhancer" }
    ],
    "Wheels & Glass": [
        { name: "Wheel Cleaners", price: 650, desc: "Acid-free Iron Remover" },
        { name: "Tire Dressings", price: 550, desc: "Satin Finish Shine" },
        { name: "Glass Cleaners", price: 400, desc: "Ammonia-free Clarity" },
        { name: "Plastic & Trim Restorers", price: 800, desc: "UV Fading Protection" }
    ],
    "Interior Care": [
        { name: "All-purpose Cleaners", price: 450, desc: "Multi-surface Safe" },
        { name: "Interior Cleaners", price: 550, desc: "Matte Finish Protectant" },
        { name: "Leather Cleaners", price: 700, desc: "Gentle pH Balanced" },
        { name: "Carpet Extractors", price: 1200, desc: "Deep Fabric Cleaning" },
        { name: "Interior Polishes", price: 600, desc: "Dust-repellant Formula" },
        { name: "Odors/ Scent", price: 250, desc: "Long-lasting Air Fresh" }
    ]
};

// --- STATE MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('velora_cart')) || [];
let isLoginMode = true;

document.addEventListener('DOMContentLoaded', () => {
    updateHeader(); // Init header count on load
});

// --- UI HELPERS ---
function showToast(msg) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function saveCart() {
    localStorage.setItem('velora_cart', JSON.stringify(cart));
    updateHeader();
}

window.switchView = (vid) => {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.getElementById(vid).classList.add('active');
    if (vid === 'view-cart') renderCart();
};

// --- CART LOGIC ---
window.add = (name, price, id) => {
    const qtyInput = document.getElementById(id);
    const qty = parseInt(qtyInput.value) || 1;
    const existing = cart.find(i => i.name === name);
    
    if (existing) existing.qty += qty;
    else cart.push({ name, price, qty });
    
    qtyInput.value = 1;
    saveCart();
    showToast(`Added ${qty} x ${name} to cart.`);
};

function updateHeader() {
    const count = cart.reduce((s, i) => s + i.qty, 0);
    const total = cart.reduce((s, i) => s + (i.price * i.qty), 0);
    document.getElementById('cart-count').innerText = `${count} Items`;
    document.getElementById('cart-total').innerText = `₹${total.toLocaleString()}`;
}

window.remove = (i) => { cart.splice(i, 1); saveCart(); renderCart(); };

// --- RENDERING ---
function loadDashboard() {
    // Packages
    const pkgList = document.getElementById('package-list');
    pkgList.innerHTML = packages.map((p, i) => `
        <div class="card">
            <div class="pkg-header"><h3>${p.name}</h3><span class="pkg-price">₹${p.price}</span></div>
            <ul class="pkg-list">${p.items.map(li => `<li>${li}</li>`).join('')}</ul>
            <div style="display:flex; align-items:center;">
                <input type="number" id="pkg-q-${i}" value="1" min="1" class="qty-ctrl">
                <button class="primary-btn" onclick="add('${p.name}', ${p.price}, 'pkg-q-${i}')">Add Service</button>
            </div>
        </div>`).join('');

    // Products
    const catalogList = document.getElementById('product-catalog');
    let html = '';
    for (const [category, items] of Object.entries(catalogItems)) {
        html += `<h3 style="margin: 30px 0 15px; color: var(--velora-royal);">${category}</h3>`;
        items.forEach((item, idx) => {
            const id = `prod-${category.replace(/\s/g, '').replace(/&/g, '')}-${idx}`;
            html += `
                <div class="prod-row" data-name="${item.name}">
                    <div><div style="font-weight:700;">${item.name}</div><div style="color:#777; font-size:0.8rem;">${item.desc}</div></div>
                    <div style="display:flex; align-items:center;">
                        <span style="margin-right:20px; font-weight:700;">₹${item.price}</span>
                        <input type="number" id="${id}" value="1" min="1" class="qty-ctrl">
                        <button class="add-tag" onclick="add('${item.name}', ${item.price}, '${id}')">Add</button>
                    </div>
                </div>`;
        });
    }
    catalogList.innerHTML = html;
}

window.renderCart = () => {
    const body = document.getElementById('cart-body');
    const empty = document.getElementById('empty-state');
    const table = document.getElementById('cart-table');
    body.innerHTML = '';
    let sub = 0;

    if (cart.length === 0) {
        empty.style.display = 'block'; table.style.display = 'none';
    } else {
        empty.style.display = 'none'; table.style.display = 'table';
        cart.forEach((item, idx) => {
            const line = item.price * item.qty;
            sub += line;
            body.innerHTML += `<tr><td><strong>${item.name}</strong></td><td>₹${item.price}</td><td>${item.qty}</td><td>₹${line.toLocaleString()}</td><td><button onclick="remove(${idx})" style="color:red; background:none; border:none; cursor:pointer;">✕</button></td></tr>`;
        });
    }
    
    const tax = Math.round(sub * 0.18);
    document.getElementById('bill-sub').innerText = `₹${sub.toLocaleString()}`;
    document.getElementById('bill-tax').innerText = `₹${tax.toLocaleString()}`;
    document.getElementById('bill-total').innerText = `₹${(sub + tax).toLocaleString()}`;
};

// --- AUTH & SYSTEM ---
window.handleLogout = () => { 
    localStorage.removeItem('velora_cart'); 
    location.reload(); 
};

window.filterItems = () => {
    const term = document.getElementById('search-input').value.toLowerCase();
    document.querySelectorAll('.prod-row').forEach(row => {
        row.style.display = row.getAttribute('data-name').toLowerCase().includes(term) ? 'flex' : 'none';
    });
};

document.getElementById('auth-toggle').addEventListener('click', (e) => {
    e.preventDefault();
    isLoginMode = !isLoginMode;
    document.getElementById('auth-title').innerText = isLoginMode ? "Welcome Back" : "Join Velora";
    document.getElementById('btn-auth-submit').innerText = isLoginMode ? "Sign In" : "Create Account";
    document.getElementById('reg-name-wrap').style.display = isLoginMode ? "none" : "block";
    document.getElementById('auth-toggle').innerText = isLoginMode ? "Create Account" : "Sign In";
});

document.getElementById('auth-form').addEventListener('submit', (e) => {
    e.preventDefault();
    switchView('view-dashboard');
    loadDashboard();
    showToast("Welcome to Velora AutoCare");
});

window.confirmBooking = () => {
    if (cart.length === 0) return showToast("Your cart is empty!");
    showToast("Order Confirmed! A Velora agent will contact you shortly.");
    cart = [];
    localStorage.removeItem('velora_cart');
    updateHeader();
    setTimeout(() => switchView('view-dashboard'), 2000);
};