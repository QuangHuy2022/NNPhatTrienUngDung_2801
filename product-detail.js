// Product Detail Page Logic
function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('id'));
}

function loadProductDetail() {
  const productId = getProductIdFromUrl();
  const product = products.find(p => p.id === productId);

  if (!product) {
    document.getElementById('productDetail').innerHTML = '<p style="color: white; padding: 40px; text-align: center;">Sản phẩm không tồn tại</p>';
    return;
  }

  const imageUrl = (product.images && product.images.length > 0) ? product.images[0] : '';
  const price = product.price.toLocaleString('vi-VN');
  
  // Color gradient SVG placeholder
  const colors = ['667eea', '764ba2', 'f093fb', 'f5576c', '4facfe', '00f2fe', '43e97b', '38f9d7'];
  const color1 = colors[product.id % colors.length];
  const color2 = colors[(product.id + 1) % colors.length];
  const placeholderSVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%' y1='0%' x2='100%' y2='100%'%3E%3Cstop offset='0%' style='stop-color:%23${color1};stop-opacity:1'/%3E%3Cstop offset='100%' style='stop-color:%23${color2};stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='400' fill='url(%23grad)'/%3E%3Ctext x='50%' y='45%' font-size='18' font-weight='bold' fill='white' text-anchor='middle' dominant-baseline='middle'%3E${product.title}%3C/text%3E%3Ctext x='50%' y='55%' font-size='14' fill='rgba(255,255,255,0.8)' text-anchor='middle' dominant-baseline='middle'%3E${price} VNĐ%3C/text%3E%3C/svg%3E`;

  const detailHTML = `
    <div class="product-detail-image" id="detailImgContainer">
    </div>
    <div class="product-detail-info">
      <span class="category-badge">${product.category.name}</span>
      <h1>${product.title}</h1>
      <div class="price">${price} VNĐ</div>
      <p class="description">${product.description}</p>
      
      <div class="quantity-selector">
        <label>Số lượng:</label>
        <input type="number" id="quantity" value="1" min="1" max="100">
      </div>

      <button onclick="addProductToCart(${product.id})" class="btn-detail-add-cart">
        Thêm vào giỏ hàng
      </button>

      <div style="margin-top: 30px; padding-top: 30px; border-top: 1px solid #eee;">
        <h3 style="color: #333; margin-bottom: 15px;">Thông tin chi tiết</h3>
        <p><strong>Mã sản phẩm:</strong> ${product.id}</p>
        <p><strong>Slug:</strong> ${product.slug}</p>
        <p><strong>Danh mục:</strong> ${product.category.name}</p>
        <p><strong>Ngày tạo:</strong> ${new Date(product.creationAt).toLocaleDateString('vi-VN')}</p>
      </div>
    </div>
  `;
  
  document.getElementById('productDetail').innerHTML = detailHTML;
  
  // Safely set image after HTML is rendered
  const imgContainer = document.getElementById('detailImgContainer');
  const img = document.createElement('img');
  img.src = imageUrl || placeholderSVG;
  img.alt = product.title;
  img.onerror = function() {
    this.src = placeholderSVG;
  };
  imgContainer.appendChild(img);
}

function addProductToCart(productId) {
  const quantity = parseInt(document.getElementById('quantity').value) || 1;
  const product = products.find(p => p.id === productId);

  if (!product) return;

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: (product.images && product.images.length > 0) ? product.images[0] : '',
      quantity: quantity
    });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${product.title} đã được thêm vào giỏ hàng (${quantity} cái)!`);
  updateCartCount();
}

document.addEventListener('DOMContentLoaded', function() {
  loadProductDetail();
  updateCartCount();
});
