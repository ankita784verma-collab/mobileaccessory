/* ==========================================================================
   Product Data
   ========================================================================== */
   const products = [
    {
        id: 1,
        title: "NeonBuds Pro - Active Noise Cancelling",
        category: "Earphones",
        price: 129.99,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80"
    },
    {
        id: 2,
        title: "Quantum Charge 65W Fast Adapter",
        category: "Chargers",
        price: 45.00,
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&q=80"
    },
    {
        id: 3,
        title: "Titan 20,000mAh Power Bank",
        category: "Power Banks",
        price: 75.50,
        image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80"
    },
    {
        id: 4,
        title: "AeroShield iPhone 15 Pro Case",
        category: "Phone Cases",
        price: 29.99,
        image: "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?w=500&q=80"
    },
    {
        id: 5,
        title: "SonicWave Wireless Earbuds",
        category: "Earphones",
        price: 89.99,
        image: "https://images.unsplash.com/photo-1572569438065-8074ce08f511?w=500&q=80"
    },
    {
        id: 6,
        title: "Magnetic Link Apple Watch Band",
        category: "Smart Watch",
        price: 35.00,
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&q=80"
    },
    {
        id: 7,
        title: "MagSafe 3-in-1 Charging Station",
        category: "Chargers",
        price: 110.00,
        image: "https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=500&q=80"
    },
    {
        id: 8,
        title: "Rugged Armor Galaxy S24 Case",
        category: "Phone Cases",
        price: 24.99,
        image: "https://images.unsplash.com/photo-1541411516088-75b253db9366?w=500&q=80"
    }
];

/* ==========================================================================
   State Management
   ========================================================================== */
let cart = JSON.parse(localStorage.getItem('neonTechCart')) || [];

/* ==========================================================================
   DOM Elements
   ========================================================================== */
const productsContainer = document.getElementById('products-container');
const cartToggleBtn = document.getElementById('cart-toggle-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartBadge = document.getElementById('cart-badge');
const cartCount = document.getElementById('cart-count');
const cartTotalPrice = document.getElementById('cart-total-price');
const emptyCartMsg = document.getElementById('empty-cart-msg');
const continueShoppingBtn = document.getElementById('continue-shopping');
const checkoutBtn = document.getElementById('checkout-btn');

// Auth Modals
const authBtn = document.getElementById('auth-btn');
const closeAuthBtn = document.getElementById('close-auth');
const authModal = document.getElementById('auth-modal');
const authOverlay = document.getElementById('auth-overlay');
const authTabs = document.querySelectorAll('.auth-tab');
const authForms = document.querySelectorAll('.auth-form');

// Mobile Nav
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');
const mobileLinks = document.querySelectorAll('.mobile-link');

/* ==========================================================================
   Initialization
   ========================================================================== */
function init() {
    renderProducts();
    updateCartUI();
    setupEventListeners();
    handleScroll();
}

/* ==========================================================================
   Render Products
   ========================================================================== */
function renderProducts() {
    productsContainer.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.title}" class="product-img">
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-title" title="${product.title}">${product.title}</h3>
                <div class="product-bottom">
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                    <button class="add-to-cart-btn" data-id="${product.id}" aria-label="Add to cart">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        
        productsContainer.appendChild(productCard);
    });

    // Add event listeners to newly created buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.getAttribute('data-id'));
            addToCart(id);
            
            // Visual feedback
            const icon = e.currentTarget.querySelector('i');
            icon.classList.remove('fa-plus');
            icon.classList.add('fa-check');
            
            setTimeout(() => {
                icon.classList.remove('fa-check');
                icon.classList.add('fa-plus');
            }, 1000);
        });
    });
}

/* ==========================================================================
   Cart Logic
   ========================================================================== */
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart();
    updateCartUI();
    
    // Auto open cart on add (optional, can be annoying if doing multiple additions)
    // openCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    saveCart();
    updateCartUI();
}

function changeQuantity(id, amount) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += amount;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('neonTechCart', JSON.stringify(cart));
}

function updateCartUI() {
    // Update badge and counts
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartBadge.textContent = totalItems;
    cartCount.textContent = totalItems;
    
    // Render cart items
    if (cart.length === 0) {
        // Show empty message, remove all other item elements
        const itemElements = cartItemsContainer.querySelectorAll('.cart-item');
        itemElements.forEach(el => el.remove());
        emptyCartMsg.classList.remove('hidden');
        checkoutBtn.disabled = true;
        cartTotalPrice.textContent = '$0.00';
    } else {
        emptyCartMsg.classList.add('hidden');
        checkoutBtn.disabled = false;
        
        // Remove existing items before re-rendering
        const itemElements = cartItemsContainer.querySelectorAll('.cart-item');
        itemElements.forEach(el => el.remove());
        
        let total = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="cart-item-img">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.title}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-actions">
                        <div class="qty-controls">
                            <button class="qty-btn minus-btn" data-id="${item.id}"><i class="fa-solid fa-minus"></i></button>
                            <span class="qty-value">${item.quantity}</span>
                            <button class="qty-btn plus-btn" data-id="${item.id}"><i class="fa-solid fa-plus"></i></button>
                        </div>
                        <button class="remove-btn" data-id="${item.id}"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </div>
            `;
            
            // Insert before the empty cart message
            cartItemsContainer.insertBefore(cartItem, emptyCartMsg);
        });
        
        cartTotalPrice.textContent = '$' + total.toFixed(2);
        
        // Attach event listeners to new buttons
        document.querySelectorAll('.plus-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                changeQuantity(id, 1);
            });
        });
        
        document.querySelectorAll('.minus-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                changeQuantity(id, -1);
            });
        });
        
        document.querySelectorAll('.remove-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                removeFromCart(id);
            });
        });
    }
}

/* ==========================================================================
   UI Toggles & Modals
   ========================================================================== */
function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeCart() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function openAuthModal() {
    authModal.classList.add('active');
    authOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
    authModal.classList.remove('active');
    authOverlay.classList.remove('active');
    document.body.style.overflow = '';
    
    // Hide success message if visible
    document.getElementById('auth-success-msg').classList.add('hidden');
    // Show forms again
    document.querySelectorAll('.auth-form').forEach(form => {
        if (form.id === 'login-form') form.classList.add('active');
        else form.classList.remove('active');
    });
    // Reset tabs
    authTabs.forEach(t => {
        if (t.dataset.target === 'login-form') t.classList.add('active');
        else t.classList.remove('active');
    });
}

function toggleMobileNav() {
    mobileNav.classList.toggle('active');
}

/* ==========================================================================
   Event Listeners
   ========================================================================== */
function setupEventListeners() {
    // Cart Events
    cartToggleBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);
    continueShoppingBtn.addEventListener('click', closeCart);
    
    checkoutBtn.addEventListener('click', () => {
        alert('Thank you for your purchase! (This is a frontend-only demo)');
        cart = [];
        saveCart();
        updateCartUI();
        closeCart();
    });

    // Auth Modal Events
    authBtn.addEventListener('click', openAuthModal);
    closeAuthBtn.addEventListener('click', closeAuthModal);
    authOverlay.addEventListener('click', closeAuthModal);
    
    // Auth Tabs Toggle
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all tabs and forms
            authTabs.forEach(t => t.classList.remove('active'));
            authForms.forEach(f => f.classList.remove('active'));
            
            // Add active to clicked tab and corresponding form
            tab.classList.add('active');
            const targetId = tab.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Mobile Menu
    mobileMenuBtn.addEventListener('click', toggleMobileNav);
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('active');
        });
    });

    // Form Submissions
    const loginForm = document.getElementById('login-form');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleAuthSuccess('Logged in successfully!');
    });

    const signupForm = document.getElementById('signup-form');
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        handleAuthSuccess('Account created successfully!');
    });

    const newsletterForm = document.getElementById('newsletter-form');
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing!');
        newsletterForm.reset();
    });

    // Scroll Events for Navbar
    window.addEventListener('scroll', handleScroll);
}

function handleAuthSuccess(message) {
    // Hide forms
    authForms.forEach(f => f.classList.remove('active'));
    
    // Show success message
    const successMsg = document.getElementById('auth-success-msg');
    successMsg.querySelector('p').textContent = message;
    successMsg.classList.remove('hidden');
    
    // Close modal after delay
    setTimeout(() => {
        closeAuthModal();
    }, 2000);
}

function handleScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.boxShadow = 'none';
    }
}

// Start Application
document.addEventListener('DOMContentLoaded', init);
