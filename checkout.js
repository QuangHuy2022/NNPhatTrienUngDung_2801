// Checkout Page Logic
function loadCheckoutData() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const orderItemsContainer = document.getElementById('orderItems');

  let totalPrice = 0;

  orderItemsContainer.innerHTML = '';
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    totalPrice += itemTotal;

    const itemElement = document.createElement('div');
    itemElement.className = 'order-item';
    itemElement.innerHTML = `
      <div>
        <strong>${item.title}</strong><br>
        <small>${item.quantity} x ${item.price.toLocaleString('vi-VN')} VNĐ</small>
      </div>
      <div>${itemTotal.toLocaleString('vi-VN')} VNĐ</div>
    `;
    orderItemsContainer.appendChild(itemElement);
  });

  document.getElementById('checkoutTotal').textContent = totalPrice.toLocaleString('vi-VN') + ' VNĐ';
  document.getElementById('checkoutGrandTotal').textContent = totalPrice.toLocaleString('vi-VN') + ' VNĐ';
}

function completeCheckout() {
  const form = document.getElementById('checkoutForm');
  
  if (!form.checkValidity()) {
    alert('Vui lòng điền đầy đủ thông tin!');
    return;
  }

  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  if (cart.length === 0) {
    alert('Giỏ hàng trống!');
    return;
  }

  const orderData = {
    customer: {
      fullName: document.getElementById('fullName').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      address: document.getElementById('address').value,
      city: document.getElementById('city').value,
      district: document.getElementById('district').value
    },
    payment: document.querySelector('input[name="payment"]:checked').value,
    items: cart,
    totalPrice: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    orderDate: new Date().toISOString()
  };

  // Save order to localStorage
  let orders = JSON.parse(localStorage.getItem('orders')) || [];
  orders.push(orderData);
  localStorage.setItem('orders', JSON.stringify(orders));

  // Clear cart
  localStorage.removeItem('cart');

  alert('Đơn hàng của bạn đã được tạo thành công!\n\nCảm ơn bạn đã mua hàng!');
  window.location.href = 'index.html';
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
  loadCheckoutData();
  updateCartCount();
});
