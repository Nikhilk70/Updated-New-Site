document.addEventListener("DOMContentLoaded", () => {
    const tabButtons = document.querySelectorAll(".tab-button");
    const tabContents = document.querySelectorAll(".tab-content");
    const tabIndicator = document.querySelector(".tab-indicator");

    tabButtons.forEach((button, index) => {
        button.addEventListener("click", () => {
        // Remove active class from all buttons & contents
        tabButtons.forEach(btn => btn.classList.remove("active"));
        tabContents.forEach(content => content.classList.remove("active"));

        // Add active to clicked button & its tab
        button.classList.add("active");
        const tabId = button.getAttribute("data-tab");
        document.getElementById(tabId).classList.add("active");

        // Move tab indicator (optional)
        if (tabIndicator) {
            tabIndicator.style.left = button.offsetLeft + "px";
            tabIndicator.style.width = button.offsetWidth + "px";
        }
        });

        // set default active tab indicator
        if (index === 0 && tabIndicator) {
        tabIndicator.style.left = button.offsetLeft + "px";
        tabIndicator.style.width = button.offsetWidth + "px";
        }
    });
});

function activateAllTabs() {
    const tabButtons = document.querySelectorAll(".tab-button");
    const tabContents = document.querySelectorAll(".tab-content");

    // Add "active" class to all buttons & contents
    tabButtons.forEach(btn => btn.classList.add("active"));
    tabContents.forEach(content => content.classList.add("active"));

    // Optional: hide the indicator since multiple are active
    const tabIndicator = document.querySelector(".tab-indicator");
    if (tabIndicator) {
        tabIndicator.style.width = "0"; // or keep it hidden
    }
    document.getElementById("product-cart").style.display = "none";
    document.getElementById("detail-product").style.display = "none";
    showMensProducts();
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


function showHome() {
    document.getElementById("product-cart").style.display = "none";
    document.getElementById("detail-product").style.display = "none";
    document.getElementById("men_products").style.display = "none";
    document.getElementById("arrival_section").style.display = "";
    document.getElementById("why_section").style.display = "";
    document.getElementById("slider_section").style.display = "";
    document.getElementById("product_section").style.display = "";
    document.getElementById("hero_area").style.display = "";
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function showMensProducts() {
    document.getElementById("men_products").style.display = "";
    document.getElementById("why_section").style.display = "none";
    document.getElementById("slider_section").style.display = "none";
    document.getElementById("product_section").style.display = "none";
    document.getElementById("hero_area").style.display = "none";
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
function showProductDetails() {
    document.getElementById("detail-product").style.display = "";
    document.getElementById("men_products").style.display = "none";
    document.getElementById("why_section").style.display = "none";
    document.getElementById("slider_section").style.display = "none";
    document.getElementById("product_section").style.display = "none";
    document.getElementById("hero_area").style.display = "none";
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
function showCartList() {
    document.getElementById("product-cart").style.display = "";
    document.getElementById("detail-product").style.display = "none";
    document.getElementById("men_products").style.display = "none";
    document.getElementById("arrival_section").style.display = "none";
    document.getElementById("why_section").style.display = "none";
    document.getElementById("slider_section").style.display = "none";
    document.getElementById("product_section").style.display = "none";
    document.getElementById("hero_area").style.display = "none";
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

let selectedSize = 'M';
let currentQuantity = 1;

function changeImage(thumbnail) {
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    // Remove active class from all thumbnails
    thumbnails.forEach(thumb => thumb.classList.remove('active'));
    
    // Add active class to clicked thumbnail
    thumbnail.classList.add('active');
    
    // Change main image
    mainImage.src = thumbnail.src.replace('w=200', 'w=1000');
}

function selectSize(element) {
    const sizeOptions = document.querySelectorAll('.size-option');
    sizeOptions.forEach(option => option.classList.remove('selected'));
    element.classList.add('selected');
    selectedSize = element.textContent;
}

function changeQuantity(change) {
    const quantityInput = document.getElementById('quantity');
    let newQuantity = parseInt(quantityInput.value) + change;
    
    if (newQuantity >= 1 && newQuantity <= 10) {
        quantityInput.value = newQuantity;
        currentQuantity = newQuantity;
    }
}

function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function addToCart() {
    const product = {
        name: 'Classic Men\'s Cotton Shirt',
        price: 49.99,
        size: selectedSize,
        quantity: currentQuantity
    };
    
    // In a real application, you would add this to your cart system
    console.log('Added to cart:', product);
    showNotification(`Added ${currentQuantity} item(s) to cart!`);
}

function buyNow() {
    const product = {
        name: 'Classic Men\'s Cotton Shirt',
        price: 49.99,
        size: selectedSize,
        quantity: currentQuantity
    };
    
    // In a real application, you would redirect to checkout
    console.log('Proceeding to checkout:', product);
    showNotification('Redirecting to checkout...');
    
    // Simulate redirect delay
    setTimeout(() => {
        alert('This would redirect to the checkout page in a real application!');
    }, 1000);
}

function goBack() {
    // In a real application, this would navigate back to the products page
    history.back();
}

// Update quantity when input changes
document.getElementById('quantity').addEventListener('change', function() {
    let value = parseInt(this.value);
    if (value < 1) value = 1;
    if (value > 10) value = 10;
    this.value = value;
    currentQuantity = value;
});

// Add some interactive animations
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});


let cartData = {
    1: { name: "Classic Men's Cotton Shirt", price: 49.99, quantity: 2, size: "M", color: "Blue" },
    2: { name: "Premium Cotton Shirt", price: 59.99, quantity: 1, size: "L", color: "White" }
};

function updateQuantity(itemId, change) {
    if (cartData[itemId]) {
        cartData[itemId].quantity += change;
        
        if (cartData[itemId].quantity <= 0) {
            removeItem(itemId);
            return;
        }
        
        // Update display
        const qtyElements = document.querySelectorAll(`#qty-${itemId}, [data-id="${itemId}"] .quantity-display`);
        qtyElements.forEach(el => el.textContent = cartData[itemId].quantity);
        
        updateSummary();
        showNotification('Cart updated');
    }
}

function removeItem(itemId) {
    if (cartData[itemId]) {
        delete cartData[itemId];
        
        // Remove from DOM
        const itemElement = document.querySelector(`[data-id="${itemId}"]`);
        if (itemElement) {
            itemElement.style.transform = 'translateX(-100%)';
            itemElement.style.opacity = '0';
            setTimeout(() => {
                itemElement.remove();
                updateSummary();
                checkEmptyCart();
            }, 300);
        }
        
        showNotification('Item removed from cart');
    }
}

function updateSummary() {
    let subtotal = 0;
    let totalItems = 0;
    
    Object.values(cartData).forEach(item => {
        subtotal += item.price * item.quantity;
        totalItems += item.quantity;
    });
    
    const tax = subtotal * 0.08; // 8% tax
    const discount = parseFloat(document.getElementById('discount').textContent.replace('-$', '')) || 0;
    const total = subtotal + tax - discount;
    
    // Update display
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
    document.getElementById('cartCount').textContent = `${totalItems} item${totalItems !== 1 ? 's' : ''}`;
}

function applyPromo() {
    const promoCode = document.getElementById('promoInput').value.trim().toUpperCase();
    const discountElement = document.getElementById('discount');
    
    if (promoCode === 'SAVE10') {
        const subtotal = parseFloat(document.getElementById('subtotal').textContent.replace('$', ''));
        const discount = subtotal * 0.1; // 10% discount
        discountElement.textContent = `-$${discount.toFixed(2)}`;
        showNotification('Promo code applied! 10% off');
        updateSummary();
    } else if (promoCode === 'FREESHIP') {
        showNotification('Free shipping already applied!');
    } else if (promoCode) {
        showNotification('Invalid promo code');
    }
    
    document.getElementById('promoInput').value = '';
}

function proceedToCheckout() {
    if (Object.keys(cartData).length === 0) {
        showNotification('Your cart is empty');
        return;
    }
    
    showNotification('Redirecting to checkout...');
    setTimeout(() => {
        alert('This would redirect to the checkout page in a real application!');
    }, 1000);
}

function checkEmptyCart() {
    if (Object.keys(cartData).length === 0) {
        const cartItems = document.getElementById('cartItems');
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <div class="empty-cart-text">Your cart is empty</div>
                <a href="#" class="continue-shopping" onclick="goBack()">Start Shopping</a>
            </div>
        `;
    }
}

function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Initialize the cart
updateSummary();

// Enter key support for promo code
document.getElementById('promoInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        applyPromo();
    }
});