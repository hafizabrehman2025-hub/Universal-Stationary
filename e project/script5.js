// ----------------------------------------------------
// INITIALIZATION AND GLOBAL STATE 
// ----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // 💡 IMPORTANT: Inject the notification container into the body 
    document.body.insertAdjacentHTML('beforeend', '<div id="notification-container"></div>');
    
    initializeProducts();
    setupEventListeners();
    // Update badge counts on all pages on load
    updateWishlistCountBadge(); 
    updateCartCountBadge(); 
});

// Mock Product Database (Essential for all pages to work)
const MOCK_PRODUCTS_DATA = [
    // PENS & PENCILS (IDs 101 - 105)
    { id: 101, name: "Premium Fountain Pen Set", price: 1499, image: "https://i.pinimg.com/1200x/35/9d/f6/359df6acc4f7f99ab9b6149efbefeb7a.jpg", category: "Pens & Pencils", description: "A luxurious set with a fine nib fountain pen and 5 ink cartridges. Perfect for professional use." },
    { id: 102, name: "HB Graphite Pencil", price: 149, image: "https://i.pinimg.com/1200x/f1/70/25/f1702589c4be500f341e2f939128a2cc.jpg", category: "Pens & Pencils", description: "A versatile pencil used for writing, sketching, and drafting. Offers a balanced hardness suitable for everyday." },
    { id: 103, name: "Fountain Pen", price: 1499, image: "https://i.pinimg.com/1200x/78/80/93/788093b8199e68775136608dda7b9339.jpg", category: "Pens & Pencils", description: "Premium pen with nib-based ink flow. Often used for calligraphy or elegant handwriting" },
    { id: 104, name: "Mechanical Pencil (0.5 mm)", price: 450, image: "https://i.pinimg.com/736x/c7/b1/26/c7b12641461f7553366ae4ca53a41f6a.jpg", category: "Pens & Pencils", description: "A refillable pencil that provides consistent fine lines; commonly used for detailed writing and engineering work." },
    { id: 105, name: "Gel Ink Pen", price: 899, image: "https://i.pinimg.com/1200x/60/c4/b2/60c4b228f5818413824441784b9bd551.jpg", category: "Pens & Pencils", description: "Smooth, fast-drying pen with rich pigmentation. Ideal for notes, journaling, and precision writing." },
    
    // NOTEBOOKS & PAPER (IDs 201 - 205)
    { id: 201, name: "A4 Professional Notebook", price: 450, image: "https://i.pinimg.com/1200x/c0/e4/75/c0e4756e35241b825d1e501726e91f5a.jpg", category: "Notebooks & Paper", description: "300 pages of high-quality, acid-free paper. Hardcover with elastic closure." },
    { id: 202, name: "A4 Copier Paper (80 GSM)", price: 299, image: "https://i.pinimg.com/1200x/72/25/53/72255393d6903c2eb5bdfd6a9e9e8895.jpg", category: "Notebooks & Paper", description: "Standard-quality multipurpose paper used in printers, copiers, and for general documentation." },
    { id: 203, name: "Sticky Notes", price: 99, image: "https://i.pinimg.com/736x/27/9f/99/279f995a9eb9e08b781e2d08d295b567.jpg", category: "Notebooks & Paper", description: "Small adhesive-backed paper squares used for reminders and quick notes." },
    { id: 204, name: "Index Cards", price: 150, image: "https://i.pinimg.com/1200x/89/7c/a6/897ca664884bf563f7c7eb7e22e289bc.jpg", category: "Notebooks & Paper", description: "Small cards used for study notes, presentations, and filing key information." },
    { id: 205, name: "Legal Pad", price: 199, image: "https://i.pinimg.com/1200x/6a/56/6b/6a566b93961f6fb77bea27701e1fb5f0.jpg", category: "Notebooks & Paper", description: "Yellow, lined pad often used by professionals for notes and drafting." },
    
    // ART SUPPLIES (IDs 301 - 304)
    { id: 301, name: "Watercolor Paint Set (36 Shades)", price: 899, image: "https://i.pinimg.com/736x/00/f5/6b/00f56b27ef0961cedd98f958c1617f5b.jpg", category: "Art Supplies", description: "Vibrant, non-toxic watercolor set for artists of all levels." },
    { id: 302, name: "Permanent Marker", price: 49, image: "https://i.pinimg.com/1200x/78/eb/51/78eb51ff3a66746831582a5833709195.jpg", category: "Art Supplies", description: "Permanent Marker" },
    { id: 303, name: "Spiral Notebook", price: 199, image: "https://i.pinimg.com/736x/cb/6c/b6/cb6cb67b8a9ddc3277b2becac114eb6c.jpg", category: "Art Supplies", description: "Notebook with metal spiral binding allowing pages to turn easily and lay flat." },
    { id: 304, name: "Graph Paper Pad", price: 250, image: "https://i.pinimg.com/1200x/c6/95/47/c69547663dc0f20a4c21f6ae58f95c59.jpg", category: "Art Supplies", description: "Paper printed with grid lines for drawing diagrams, graphs, and technical sketches." },

    // OFFICE & CRAFT (IDs 401 - 413)
    { id: 401, name: "Index Card Box (Ruled Cards)", price: 199, image: "https://i.pinimg.com/1200x/a4/c0/58/a4c058fc4b9d232dc59afcfa7b32a6f1.jpg", category: "Office & Craft", description: "Durable box with 500 ruled index cards for study or office use." },
    { id: 402, name: "Ballpoint Pen", price: 50, image: "https://i.pinimg.com/1200x/9b/96/7e/9b967e61c4a37cc2f26264501de9addf.jpg", category: "Office & Craft", description: "Oil-based ink pen with long-lasting refills. Useful for office tasks and daily writing." }, 
    { id: 403, name: "Whiteboard Marker", price: 75, image: "https://i.pinimg.com/1200x/60/76/42/607642be50950e51ef9bc4e8c4b5d0f4.jpg", category: "Office & Craft", description: "Dry-erase marker used on whiteboards; easily erasable and available in multiple colors." },
    { id: 404, name: "Hardcover Journal", price: 399, image: "https://i.pinimg.com/736x/d3/a0/ad/d3a0add96ed310dc812044e7fbbcc25a.jpg", category: "Office & Craft", description: "Durable notebook with thick covers, ideal for long-term writing and journaling." },
    { id: 405, name: "Stapler", price: 250, image: "https://i.pinimg.com/736x/54/0a/7f/540a7f0c9f31c8cccfb22dba32c00d9d.jpg", category: "Office & Craft", description: "A tool that binds sheets of paper together using metal staples." },
    { id: 406, name: "Staple Remover", price: 99, image: "https://i.pinimg.com/1200x/c8/e9/c6/c8e9c62fd620edf17fd5e3359349aa72.jpg", category: "Office & Craft", description: "A small tool designed to safely extract staples without damaging paper." },
    { id: 407, name: "Paper Clips", price: 50, image: "https://i.pinimg.com/1200x/5f/14/33/5f143302d95ac3ac72d9d5afe2a8b980.jpg", category: "Office & Craft", description: "Metal clips for temporarily holding sheets of paper together." },
    { id: 408, name: "Binder Clips", price: 75, image: "https://i.pinimg.com/1200x/58/b3/6c/58b36ccee67f99232d6c6cdaaa79e2bc.jpg", category: "Office & Craft", description: "Strong clamps used to hold thicker stacks of paper securely." },
    { id: 409, name: "Hole Punch (2-Hole)", price: 499, image: "https://i.pinimg.com/1200x/2e/63/64/2e6364947f13324599719b98d1f09289.jpg", category: "Office & Craft", description: "Device used to punch holes into sheets for filing in binders." },
    { id: 410, name: "File Folder", price: 40, image: "https://i.pinimg.com/736x/bd/63/08/bd630863614ad7b76c8d3a069c7667f3.jpg", category: "Office & Craft", description: "Cardboard or plastic folder used for organizing and storing documents." },
    { id: 411, name: "Lever Arch File", price: 599, image: "https://i.pinimg.com/1200x/9b/2a/24/9b2a24f56fb4bea5de5d958e04695a68.jpg", category: "Office & Craft", description: "Large binder with a metal locking mechanism for organizing bulky documents." },
    { id: 412, name: "Desk Organizer", price: 799, image: "https://i.pinimg.com/1200x/6d/ce/f5/6dcef5af6243717f64ad6d6549c935f8.jpg", category: "Office & Craft", description: "A compartment-based holder for pens, paper clips, notepads, and small desk tools." },
    { id: 413, name: "Envelopes (DL Size)", price: 199, image: "https://i.pinimg.com/1200x/e5/95/6a/e5956a02e992b9bb7773f0f76a68c9b2.jpg", category: "Office & Craft", description: "Standard mailing envelopes used to send letters and business documents." },
];

let products = [];
const quickViewModalEl = document.getElementById('quick-view-modal');
const modalProductContentEl = document.getElementById('modal-product-content');

// Main Page Elements (for index.html SPA functionality)
const productListingEl = document.getElementById('product-listing');
const productDetailEl = document.getElementById('product-detail');
const wishlistPageEl = document.getElementById('wishlist-page');

let wishlist = JSON.parse(localStorage.getItem('wishlist')) || []; // Stores product IDs

// ----------------------------------------------------
// CORE DATA FUNCTIONS
// ----------------------------------------------------

function getProducts() { return products.length > 0 ? products : MOCK_PRODUCTS_DATA; }

function getCartItems() {
    return JSON.parse(localStorage.getItem('cartItems')) || [];
}

function getOrders() {
    return JSON.parse(localStorage.getItem('orders')) || [];
}

// ----------------------------------------------------
// UI UPDATE FUNCTIONS
// ----------------------------------------------------

function updateCartCountBadge() {
    const cartCountEl = document.querySelector('.cart-count');
    if (!cartCountEl) return;
    
    const cartItems = getCartItems();
    const totalItems = cartItems.reduce((count, item) => count + item.quantity, 0);
    cartCountEl.textContent = totalItems;
}

function updateWishlistCountBadge() {
    const wishlistCountEl = document.querySelector('.wishlist-count');
    if (!wishlistCountEl) return;
    
    wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    wishlistCountEl.textContent = wishlist.length;
}

function showNotification(message, type = 'success') {
    const container = document.getElementById('notification-container');
    if (!container) return; // Prevent crash if container is not injected

    const notification = document.createElement('div');
    
    let iconClass = '';
    let toastClass = '';

    switch (type) {
        case 'success':
            iconClass = 'fas fa-check-circle';
            toastClass = 'toast-success';
            break;
        case 'wishlist-add':
        case 'wishlist-remove':
            iconClass = 'fas fa-heart';
            toastClass = 'toast-wishlist';
            break;
        case 'error':
            iconClass = 'fas fa-exclamation-triangle';
            toastClass = 'toast-error';
            break;
        default:
            iconClass = 'fas fa-info-circle';
            toastClass = 'toast-success';
    }

    notification.classList.add('toast-notification', toastClass);
    notification.innerHTML = `<i class="${iconClass}"></i><span>${message}</span>`;
    
    container.appendChild(notification);
    
    // Show the notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 10); 

    // Hide and remove the notification after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        notification.addEventListener('transitionend', () => {
            notification.remove();
        });
    }, 4000); 
}


// ----------------------------------------------------
// WISHLIST LOGIC
// ----------------------------------------------------

function toggleWishlist(productId) {
    const id = parseInt(productId);
    const product = getProducts().find(p => p.id === id);

    if (!product) {
        showNotification("Error: Product not found!", 'error');
        return;
    }

    const index = wishlist.indexOf(id);

    if (index > -1) {
        // Remove from wishlist
        wishlist.splice(index, 1);
        showNotification(`${product.name} removed from Wishlist!`, 'wishlist-remove');
    } else {
        // Add to wishlist
        wishlist.push(id);
        showNotification(`${product.name} added to Wishlist!`, 'wishlist-add');
    }

    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCountBadge();
    updateWishlistButtonState(id);
}

function updateWishlistButtonState(productId) {
    const id = parseInt(productId);
    // Find all wishlist buttons for this product (on product card, quick view, detail page)
    const wishlistBtns = document.querySelectorAll(`.wishlist-btn[data-product-id="${id}"]`);

    wishlistBtns.forEach(btn => {
        if (wishlist.includes(id)) {
            btn.classList.add('active');
            btn.innerHTML = '<i class="fas fa-heart"></i>'; // Solid heart
        } else {
            btn.classList.remove('active');
            btn.innerHTML = '<i class="far fa-heart"></i>'; // Outline heart
        }
    });
}

// ----------------------------------------------------
// CART LOGIC
// ----------------------------------------------------

function addToCart(productId, quantity = 1) {
    const id = parseInt(productId);
    const product = getProducts().find(p => p.id === id);
    if (!product) return;

    let cartItems = getCartItems();
    const existingItemIndex = cartItems.findIndex(item => item.id === id);

    if (existingItemIndex > -1) {
        // Item exists, increase quantity
        cartItems[existingItemIndex].quantity += quantity;
    } else {
        // New item, add to cart
        cartItems.push({
            id: id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartCountBadge();
    showNotification(`${quantity} x ${product.name} added to Cart!`);

    // Close modal if item was added from quick view
    if (quickViewModalEl && quickViewModalEl.style.display === 'block') {
        closeModal();
    }
}

function removeFromCart(productId) {
    const id = parseInt(productId);
    let cartItems = getCartItems();
    const initialLength = cartItems.length;

    cartItems = cartItems.filter(item => item.id !== id);

    if (cartItems.length < initialLength) {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        updateCartCountBadge();
        const product = getProducts().find(p => p.id === id);
        showNotification(`${product ? product.name : 'Item'} removed from Cart.`, 'error');
        // If on cart.html, re-render the cart page
        if (typeof renderCart === 'function') {
            renderCart();
        }
    }
}

function updateCartItemQuantity(productId, newQuantity) {
    const id = parseInt(productId);
    let cartItems = getCartItems();
    const itemIndex = cartItems.findIndex(item => item.id === id);

    if (itemIndex > -1) {
        const item = cartItems[itemIndex];
        const product = getProducts().find(p => p.id === id);

        if (newQuantity <= 0) {
            removeFromCart(id);
            return;
        }

        item.quantity = newQuantity;
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
        updateCartCountBadge();
        
        // If on cart.html, re-render or update totals
        if (typeof renderCart === 'function') {
            renderCart();
        } else {
             // For general updates on other pages
            showNotification(`Quantity of ${item.name} updated to ${newQuantity}.`);
        }
    }
}

// ----------------------------------------------------
// CHECKOUT & ORDERS LOGIC
// ----------------------------------------------------

/**
 * Places the final order, saves it to storage, and clears the cart.
 * This is called from checkout.html
 */
function placeOrder(customerDetails) {
    const cartItems = getCartItems();
    if (cartItems.length === 0) {
        showNotification("Your cart is empty. Please add items to place an order.", 'error');
        return false;
    }

    let orders = getOrders();
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 500 ? 0 : 40;
    const grandTotal = subtotal + shipping;

    const newOrder = {
        id: Date.now(), // Unique ID for the order
        date: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
        items: cartItems,
        totalAmount: grandTotal,
        shipping: shipping,
        subtotal: subtotal,
        status: 'Pending', // Default status for new orders
        customerName: customerDetails.customerName,
        shippingAddress: customerDetails.shippingAddress,
        paymentMethod: customerDetails.paymentMethod
    };

    orders.unshift(newOrder); // Add to the start (latest first)
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear the cart
    localStorage.removeItem('cartItems');
    updateCartCountBadge();
    
    showNotification(`Order #${newOrder.id} Placed Successfully! Total: ₹ ${grandTotal}`, 'success');

    return true;
}

/**
 * Updates the status of an order.
 * This is called from admin.html
 */
function updateOrderStatus(orderId, newStatus) {
    const id = parseInt(orderId);
    let orders = getOrders();
    const orderIndex = orders.findIndex(order => order.id === id);

    if (orderIndex > -1) {
        orders[orderIndex].status = newStatus;
        localStorage.setItem('orders', JSON.stringify(orders));
        showNotification(`Order #${id} status updated to: ${newStatus}`, 'success');
        
        // Re-render admin dashboard if the function is available
        if (typeof renderAdminDashboard === 'function') {
            renderAdminDashboard(); 
        }
        return true;
    }
    showNotification(`Error: Order ID ${id} not found.`, 'error');
    return false;
}

// ----------------------------------------------------
// INDEX.HTML SPA NAVIGATION & RENDERING (Single Page App)
// ----------------------------------------------------

function initializeProducts() {
    products = MOCK_PRODUCTS_DATA; // Use mock data
    // Initial display: show the product listing (Home)
    showHome();
}

function setupEventListeners() {
    // Event listeners for SPA links (index.html only)
    const homeLink = document.getElementById('nav-home-link');
    if (homeLink) homeLink.addEventListener('click', (e) => { e.preventDefault(); showHome(); });

    // Assuming logo also goes to home
    const logoLink = document.getElementById('home-link');
    if (logoLink) logoLink.addEventListener('click', (e) => { e.preventDefault(); showHome(); });
}


/**
 * Renders the product listing page and hides others
 */
function showHome() {
    if (!productListingEl) return;
    
    // Hide other sections (if they exist)
    if (productDetailEl) productDetailEl.style.display = 'none';
    if (wishlistPageEl) wishlistPageEl.style.display = 'none';

    productListingEl.style.display = 'grid'; // Assuming it's a grid
    renderProducts(); // Render the product cards
}

/**
 * Renders the full detail page for a product
 */
function showDetail(productId) {
    const id = parseInt(productId);
    const product = getProducts().find(p => p.id === id);
    if (!product || !productDetailEl) return;

    // Hide other sections
    if (productListingEl) productListingEl.style.display = 'none';
    if (wishlistPageEl) wishlistPageEl.style.display = 'none';

    // Show detail section
    productDetailEl.style.display = 'block';

    productDetailEl.innerHTML = renderProductDetail(product);
    updateWishlistButtonState(id); // Set the correct heart icon state
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Scroll to top
}

/**
 * Renders the full product detail HTML structure
 */
function renderProductDetail(product) {
    const isWishlisted = wishlist.includes(product.id);
    const wishlistIcon = isWishlisted ? 'fas fa-heart' : 'far fa-heart';

    return `
        <div class="container detail-container">
            <div class="product-images">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h2 class="product-name">${product.name}</h2>
                <p class="product-category"><i class="fas fa-tag"></i> Category: ${product.category}</p>
                <p class="product-price-detail">₹ ${product.price}</p>
                
                <div class="product-description">
                    <h3>About this product</h3>
                    <p>${product.description}</p>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum, eveniet. Accusamus aliquid sequi voluptate nulla. Lorem ipsum dolor sit amet.</p>
                </div>
                
                <div class="action-buttons">
                    <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}, 1)">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="wishlist-btn btn btn-secondary" data-product-id="${product.id}" onclick="toggleWishlist(${product.id})">
                        <i class="${wishlistIcon}"></i> Add to Wishlist
                    </button>
                </div>
            </div>
        </div>
    `;
}

/**
 * Renders all product cards in the listing section
 */
function renderProducts() {
    if (!productListingEl) return;

    let html = '';
    getProducts().forEach(product => {
        const isWishlisted = wishlist.includes(product.id);
        const wishlistIconClass = isWishlisted ? 'fas fa-heart' : 'far fa-heart';
        const wishlistBtnClass = isWishlisted ? 'active' : '';

        html += `
            <div class="product-card">
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.name}" onclick="showDetail(${product.id})">
                    <button class="wishlist-btn ${wishlistBtnClass}" data-product-id="${product.id}" onclick="event.stopPropagation(); toggleWishlist(${product.id})">
                        <i class="${wishlistIconClass}"></i>
                    </button>
                </div>
                <h3 class="product-name" onclick="showDetail(${product.id})">${product.name}</h3>
                <p class="product-price">₹ ${product.price}</p>
                <button class="btn btn-primary add-to-cart-btn" onclick="event.stopPropagation(); openQuickView(${product.id})">Quick View</button>
                <button class="btn btn-secondary" onclick="event.stopPropagation(); addToCart(${product.id}, 1)">Add to Cart</button>
            </div>
        `;
    });
    
    productListingEl.innerHTML = html;
}

// ----------------------------------------------------
// MODAL/QUICK VIEW LOGIC
// ----------------------------------------------------

function openQuickView(productId) {
    const id = parseInt(productId);
    const product = getProducts().find(p => p.id === id);
    if (!product || !quickViewModalEl || !modalProductContentEl) return;

    modalProductContentEl.innerHTML = renderQuickViewModal(product);
    quickViewModalEl.style.display = 'block';
    updateWishlistButtonState(id); // Set the correct heart icon state
}

function renderQuickViewModal(product) {
    const isWishlisted = wishlist.includes(product.id);
    const wishlistIcon = isWishlisted ? 'fas fa-heart' : 'far fa-heart';
    const wishlistBtnClass = isWishlisted ? 'active' : '';

    return `
        <div class="modal-product-layout">
            <div class="modal-product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="modal-product-details">
                <h2 class="modal-product-name">${product.name}</h2>
                <p class="modal-product-price">₹ ${product.price}</p>
                <p class="modal-product-description">${product.description.substring(0, 100)}...</p>
                
                <div class="quantity-control-modal">
                    <label for="qv-quantity">Quantity:</label>
                    <input type="number" id="qv-quantity" value="1" min="1" max="100">
                </div>
                
                <button class="btn btn-primary btn-lg" onclick="addToCart(${product.id}, parseInt(document.getElementById('qv-quantity').value))">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
                <button class="wishlist-btn btn btn-secondary ${wishlistBtnClass}" data-product-id="${product.id}" onclick="toggleWishlist(${product.id})">
                    <i class="${wishlistIcon}"></i> Add to Wishlist
                </button>
                <a href="#" onclick="event.preventDefault(); closeModal(); showDetail(${product.id});" class="view-details-link">
                    View Full Details <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `;
}

function closeModal() {
    if (quickViewModalEl) {
        quickViewModalEl.style.display = 'none';
    }
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    if (event.target == quickViewModalEl) {
        closeModal();
    }
}


// ----------------------------------------------------
// GLOBAL EXPORTS (Functions made available to HTML)
// ----------------------------------------------------
window.getProducts = getProducts;
window.showHome = showHome;
window.showDetail = showDetail;
window.openQuickView = openQuickView;
window.closeModal = closeModal;
window.toggleWishlist = toggleWishlist;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartItemQuantity = updateCartItemQuantity;
window.updateWishlistButtonState = updateWishlistButtonState;
window.updateCartCountBadge = updateCartCountBadge;
window.updateWishlistCountBadge = updateWishlistCountBadge;
window.showNotification = showNotification;
window.getCartItems = getCartItems; 
window.getOrders = getOrders;
window.placeOrder = placeOrder;
window.updateOrderStatus = updateOrderStatus;
// Added for wishlist.html:
window.moveToCart = function(productId) {
    addToCart(productId); // from script.js
    toggleWishlist(productId); // Remove from wishlist
    if (typeof renderWishlistPage === 'function') {
        renderWishlistPage(); // Re-render the page content
    }
    updateCartCountBadge(); 
    showNotification(`Moved '${getProducts().find(p=>p.id===productId).name}' to cart!`, 'success');
};

window.removeFromWishlist = function(productId) {
    toggleWishlist(productId); // This function (from script.js) will remove it
    if (typeof renderWishlistPage === 'function') {
        renderWishlistPage(); // Re-render the page content
    }
    updateWishlistCountBadge();
};