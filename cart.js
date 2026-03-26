// Cart functionality shared across all pages
let cart = JSON.parse(localStorage.getItem('urbanfitCart')) || [];

// Add to cart function
function addToCart(name, price, image) {
  const existingItem = cart.find(item => item.name === name);
  
  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      name: name,
      price: price,
      image: image,
      quantity: 1
    });
  }
  
  localStorage.setItem('urbanfitCart', JSON.stringify(cart));
  updateCart();
  
  // Show feedback
  const btn = event.target;
  const originalText = btn.textContent;
  btn.textContent = 'ADDED!';
  btn.style.background = '#4CAF50';
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
  }, 1000);
}

// Update cart display
function updateCart() {
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartTotal = document.getElementById('cartTotal');
  const totalAmount = document.getElementById('totalAmount');
  const checkoutBtn = document.getElementById('checkoutBtn');
  
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
  
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div class="empty-cart">
        <i class="bi bi-cart3" style="font-size: 60px; color: #ddd;"></i>
        <p style="margin-top: 20px;">Your cart is empty</p>
      </div>
    `;
    cartTotal.style.display = 'none';
    checkoutBtn.style.display = 'none';
  } else {
    let total = 0;
    let rows = '';

    cart.forEach((item, index) => {
      total += item.price * item.quantity;
      rows += `
        <tr>
          <td><img src="${item.image}" width="60" height="60" style="object-fit:cover; border-radius:8px;" alt="${item.name}"></td>
          <td>${item.name}</td>
          <td>$${item.price.toFixed(2)}</td>
          <td>${item.quantity}</td>
          <td>$${(item.price * item.quantity).toFixed(2)}</td>
          <td>
            <button class="remove-item" onclick="removeFromCart(${index})">
              <i class="bi bi-trash"></i>
            </button>
          </td>
        </tr>
      `;
    });

    cartItems.innerHTML = `
      <div class="table-responsive">
        <table class="table table-striped table-bordered table-hover align-middle">
          <thead class="table-dark">
            <tr>
              <th>Image</th>
              <th>Product</th>
              <th>Price</th>
              <th>Qty</th>
              <th>Subtotal</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
      </div>
    `;
    
    totalAmount.textContent = total.toFixed(2);
    cartTotal.style.display = 'block';
    checkoutBtn.style.display = 'block';
  }
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('urbanfitCart', JSON.stringify(cart));
  updateCart();
}

// Toggle wishlist
function toggleWishlist(btn) {
  const icon = btn.querySelector('i');
  if (icon.classList.contains('bi-heart')) {
    icon.classList.remove('bi-heart');
    icon.classList.add('bi-heart-fill');
    btn.style.color = '#FF6600';
  } else {
    icon.classList.remove('bi-heart-fill');
    icon.classList.add('bi-heart');
    btn.style.color = '';
  }
}

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
  // Initialize cart on page load
  updateCart();
  
  // Search overlay
  const searchIcon = document.getElementById('searchIcon');
  const searchClose = document.getElementById('searchClose');
  const searchOverlay = document.getElementById('searchOverlay');
  
  if (searchIcon) {
    searchIcon.addEventListener('click', (e) => {
      e.preventDefault();
      searchOverlay.classList.add('active');
      document.getElementById('searchInput').focus();
    });
  }
  
  if (searchClose) {
    searchClose.addEventListener('click', () => {
      searchOverlay.classList.remove('active');
    });
  }
  
  // Account dropdown
  const accountIcon = document.getElementById('accountIcon');
  const accountDropdown = document.getElementById('accountDropdown');
  
  if (accountIcon) {
    accountIcon.addEventListener('click', (e) => {
      e.preventDefault();
      accountDropdown.classList.toggle('show');
    });
  }
  
  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (accountIcon && accountDropdown && 
        !accountIcon.contains(e.target) && 
        !accountDropdown.contains(e.target)) {
      accountDropdown.classList.remove('show');
    }
  });
  
  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  });
  
  // Checkout button
  const checkoutBtn = document.getElementById('checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      alert('Proceeding to checkout with ' + cart.length + ' items! Total: $' + cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2));
    });
  }
});
