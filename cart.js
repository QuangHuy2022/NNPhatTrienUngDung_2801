// Cart Page Logic
function renderCart() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const cartItemsContainer = document.getElementById('cartItems');
  const cartContent = document.getElementById('cartContent');
  const emptyCart = document.getElementById('emptyCart');

  if (cart.length === 0) {
    cartContent.style.display = 'none';
    emptyCart.style.display = 'block';
    return;
  }

  cartContent.style.display = 'grid';
  emptyCart.style.display = 'none';
  cartItemsContainer.innerHTML = '';

  cart.forEach((item, index) => {
    const itemElement = document.createElement('div');
    itemElement.className = 'cart-item';
    itemElement.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="cart-item-details">
        <h4>${item.title}</h4>
        <p>${item.price.toLocaleString('vi-VN')} VNĐ</p>
      </div>
      <div class="cart-item-quantity">
        <button onclick="updateQuantity(${index}, -1)">-</button>
        <span>${item.quantity}</span>
        <button onclick="updateQuantity(${index}, 1)">+</button>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${index})">Xóa</button>
    `;
    cartItemsContainer.appendChild(itemElement);
  });

  updateCartSummary();
}

function updateQuantity(index, change) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  if (cart[index]) {
    cart[index].quantity += change;
    
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  if (confirm(`Bạn chắc chắn muốn xóa sản phẩm này khỏi giỏ hàng?`)) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
  }
}

function updateCartSummary() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  
  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach(item => {
    totalItems += item.quantity;
    totalPrice += item.price * item.quantity;
  });

  document.getElementById('totalItems').textContent = totalItems;
  document.getElementById('totalPrice').textContent = totalPrice.toLocaleString('vi-VN') + ' VNĐ';
  document.getElementById('grandTotal').textContent = totalPrice.toLocaleString('vi-VN') + ' VNĐ';
}

function proceedToCheckout() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart.length === 0) {
    alert('Giỏ hàng trống!');
    return;
  }
  window.location.href = 'checkout.html';
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountElements = document.querySelectorAll('#cartCount');
  cartCountElements.forEach(el => {
    el.textContent = count;
  });
}

document.addEventListener('DOMContentLoaded', function() {
  renderCart();
  updateCartCount();
});
