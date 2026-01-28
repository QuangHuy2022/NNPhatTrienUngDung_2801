// Profile Page Logic
function showSection(sectionName) {
  event.preventDefault();
  
  // Hide all sections
  document.querySelectorAll('.content-section').forEach(section => {
    section.classList.remove('active');
  });
  
  // Remove active from menu items
  document.querySelectorAll('.menu-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Show selected section
  const section = document.getElementById(sectionName + 'Section');
  if (section) {
    section.classList.add('active');
  }
  
  // Add active to menu item
  event.target.classList.add('active');

  // Load data for specific sections
  if (sectionName === 'orders') {
    loadUserOrders();
  } else if (sectionName === 'addresses') {
    loadUserAddresses();
  }
}

function loadUserProfile() {
  const userProfile = JSON.parse(localStorage.getItem('userProfile')) || {
    name: 'Khách hàng',
    email: 'email@example.com',
    phone: '',
    address: ''
  };

  document.getElementById('profileName').textContent = userProfile.name;
  document.getElementById('profileEmail').textContent = userProfile.email;
  document.getElementById('userName').value = userProfile.name;
  document.getElementById('userEmail').value = userProfile.email;
  document.getElementById('userPhone').value = userProfile.phone || '';
  document.getElementById('userAddress').value = userProfile.address || '';
}

function loadUserOrders() {
  const orders = JSON.parse(localStorage.getItem('orders')) || [];
  const ordersList = document.getElementById('ordersList');

  if (orders.length === 0) {
    ordersList.innerHTML = '<p>Bạn chưa có đơn hàng nào</p>';
    return;
  }

  ordersList.innerHTML = '';
  orders.forEach((order, index) => {
    const orderCard = document.createElement('div');
    orderCard.className = 'order-card';
    
    const orderDate = new Date(order.orderDate).toLocaleDateString('vi-VN');
    const itemCount = order.items.length;
    const totalPrice = order.totalPrice.toLocaleString('vi-VN');

    orderCard.innerHTML = `
      <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
        <strong>Đơn hàng #${index + 1}</strong>
        <span style="color: #667eea; font-weight: bold;">${totalPrice} VNĐ</span>
      </div>
      <p style="margin: 5px 0; color: #666; font-size: 0.9rem;">
        <strong>Ngày đặt:</strong> ${orderDate}
      </p>
      <p style="margin: 5px 0; color: #666; font-size: 0.9rem;">
        <strong>Số sản phẩm:</strong> ${itemCount}
      </p>
      <p style="margin: 5px 0; color: #666; font-size: 0.9rem;">
        <strong>Thanh toán:</strong> ${order.payment === 'cod' ? 'Khi nhận hàng' : order.payment === 'bank' ? 'Chuyển khoản' : 'Thẻ tín dụng'}
      </p>
    `;
    ordersList.appendChild(orderCard);
  });
}

function loadUserAddresses() {
  const addresses = JSON.parse(localStorage.getItem('userAddresses')) || [];
  const addressesList = document.getElementById('addressesList');

  if (addresses.length === 0) {
    addressesList.innerHTML = '<p>Chưa có địa chỉ nào</p>';
    return;
  }

  addressesList.innerHTML = '';
  addresses.forEach((address, index) => {
    const addressCard = document.createElement('div');
    addressCard.className = 'address-card';
    addressCard.innerHTML = `
      <div style="display: flex; justify-content: space-between; margin-bottom: 10px;">
        <strong>${address.name}${address.isDefault ? ' (Mặc định)' : ''}</strong>
        <button onclick="deleteAddress(${index})" style="background: #ff4757; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Xóa</button>
      </div>
      <p style="margin: 5px 0; color: #666;">${address.address}, ${address.district}, ${address.city}</p>
      <p style="margin: 5px 0; color: #666;">SĐT: ${address.phone}</p>
    `;
    addressesList.appendChild(addressCard);
  });
}

function deleteAddress(index) {
  if (confirm('Bạn chắc chắn muốn xóa địa chỉ này?')) {
    let addresses = JSON.parse(localStorage.getItem('userAddresses')) || [];
    addresses.splice(index, 1);
    localStorage.setItem('userAddresses', JSON.stringify(addresses));
    loadUserAddresses();
  }
}

function addNewAddress() {
  const address = prompt('Nhập địa chỉ mới (Định dạng: Địa chỉ, Quận/Huyện, Thành phố):');
  if (!address) return;

  let addresses = JSON.parse(localStorage.getItem('userAddresses')) || [];
  const parts = address.split(',').map(p => p.trim());

  if (parts.length !== 3) {
    alert('Định dạng không đúng!');
    return;
  }

  const phone = prompt('Nhập số điện thoại:');
  if (!phone) return;

  addresses.push({
    name: 'Địa chỉ ' + (addresses.length + 1),
    address: parts[0],
    district: parts[1],
    city: parts[2],
    phone: phone,
    isDefault: addresses.length === 0
  });

  localStorage.setItem('userAddresses', JSON.stringify(addresses));
  loadUserAddresses();
}

function saveSettings() {
  const settings = {
    emailNotify: document.getElementById('emailNotify').checked,
    smsNotify: document.getElementById('smsNotify').checked,
    promotionNotify: document.getElementById('promotionNotify').checked
  };

  localStorage.setItem('userSettings', JSON.stringify(settings));
  alert('Cài đặt đã được lưu!');
}

function logout() {
  if (confirm('Bạn chắc chắn muốn đăng xuất?')) {
    localStorage.removeItem('userProfile');
    localStorage.removeItem('userSettings');
    alert('Đã đăng xuất thành công!');
    window.location.href = 'index.html';
  }
}

function updateProfileInfo(e) {
  e.preventDefault();

  const userProfile = {
    name: document.getElementById('userName').value,
    email: document.getElementById('userEmail').value,
    phone: document.getElementById('userPhone').value,
    address: document.getElementById('userAddress').value
  };

  localStorage.setItem('userProfile', JSON.stringify(userProfile));
  document.getElementById('profileName').textContent = userProfile.name;
  document.getElementById('profileEmail').textContent = userProfile.email;
  alert('Thông tin cá nhân đã được cập nhật!');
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
  loadUserProfile();
  updateCartCount();

  const infoForm = document.getElementById('infoForm');
  if (infoForm) {
    infoForm.addEventListener('submit', updateProfileInfo);
  }
});
