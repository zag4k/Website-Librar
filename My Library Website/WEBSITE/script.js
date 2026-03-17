let cart = [];
let cartCount = 0;

// Smooth scroll to featured
function scrollToFeatured() {
    document.getElementById('featured').scrollIntoView({ behavior: 'smooth' });
}

// Add to cart functionality
function addToCart(button) {
    const book = button.closest('.book');
    const title = book.dataset.title;
    const price = parseFloat(book.dataset.price);
    
    // Check if item exists in cart
    const existingItem = cart.find(item => item.title === title);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ title, price, quantity: 1 });
    }
    
    cartCount++;
    updateCartUI();
    
    // Visual feedback
    const originalText = button.textContent;
    button.textContent = 'Added! 🎉';
    button.style.background = 'linear-gradient(135deg, #00b894 0%, #00cec9 100%)';
    
    setTimeout(() => {
        button.textContent = originalText;
        button.style.background = '';
    }, 1500);
}

// Update cart counter
function updateCartUI() {
    document.getElementById('cartCount').textContent = cartCount;
    document.getElementById('cartItemCount').textContent = cart.length;
}

// Show cart modal
function showCartModal() {
    const modal = document.getElementById('cartModal');
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    
    cartItems.innerHTML = '';
    let total = 0;
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p style="text-align: center; color: #666; font-size: 1.1rem;">Your cart is empty 🛒</p>';
    } else {
        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const itemDiv = document.createElement('div');
            itemDiv.style.cssText = `
                display: flex; 
                justify-content: space-between; 
                align-items: center; 
                padding: 1rem 0; 
                border-bottom: 1px solid #eee;
                font-size: 0.95rem;
            `;
            itemDiv.innerHTML = `
                <div style="text-align: left;">
                    <strong style="color: #333;">${item.title}</strong><br>
                    <small style="color: #666;">$${item.price.toFixed(2)} × ${item.quantity}</small>
                </div>
                <div style="text-align: right;">
                    <strong style="color: #667eea;">$${itemTotal.toFixed(2)}</strong>
                </div>
            `;
            cartItems.appendChild(itemDiv);
        });
    }
    
    cartTotal.textContent = total.toFixed(2);
    modal.style.display = 'block';
}

// Close modal
function closeModal() {
    document.getElementById('cartModal').style.display = 'none';
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty! Add some books first 🛒');
        return;
    }
    
    const total = document.getElementById('cartTotal').textContent;
    alert(`🎉 Thank you for your purchase!\n\nTotal: $${total}\n\nCheck your email for order confirmation! 📧`);
    
    // Clear cart
    cart = [];
    cartCount = 0;
    updateCartUI();
    closeModal();
}

// Read more blog
function readMore(topic) {
    alert(`📖 Opening: "${topic}"\n\nComing soon - full blog articles! ✨`);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Cart button
    document.getElementById('cartBtn').addEventListener('click', showCartModal);
    
    // Close modal on outside click
    window.onclick = function(event) {
        const modal = document.getElementById('cartModal');
        if (event.target === modal) {
            closeModal();
        }
    };
    
    // Search functionality
    document.getElementById('searchInput').addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const books = document.querySelectorAll('.book');
        
        books.forEach(book => {
            const title = book.querySelector('h4').textContent.toLowerCase();
            if (title.includes(searchTerm) || searchTerm === '') {
                book.style.display = 'block';
                book.style.opacity = '1';
            } else {
                book.style.opacity = '0.3';
                setTimeout(() => {
                    if (!title.includes(searchTerm)) book.style.display = 'none';
                }, 300);
            }
        });
    });
    
    // Smooth scrolling for navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});