// Categories Page Logic
const categoryMap = {};

function getCategoriesFromProducts() {
  const categories = {};
  products.forEach(product => {
    const category = product.category;
    if (!categories[category.id]) {
      categories[category.id] = {
        id: category.id,
        name: category.name,
        slug: category.slug,
        image: category.image,
        count: 0
      };
    }
    categories[category.id].count++;
  });
  return Object.values(categories);
}

function renderCategories() {
  const categories = getCategoriesFromProducts();
  const categoryList = document.getElementById('categoryList');
  
  categoryList.innerHTML = '';
  
  categories.forEach(category => {
    const categoryItem = document.createElement('div');
    categoryItem.className = 'category-item';
    categoryItem.onclick = () => filterByCategory(category.id);
    categoryItem.innerHTML = `
      <img src="${category.image}" alt="${category.name}">
      <h3>${category.name}</h3>
      <p>${category.count} sản phẩm</p>
    `;
    categoryList.appendChild(categoryItem);
  });
}

function filterByCategory(categoryId) {
  const categoryItems = document.querySelectorAll('.category-item');
  categoryItems.forEach(item => item.classList.remove('active'));
  event.target.closest('.category-item').classList.add('active');

  const filtered = products.filter(p => p.category.id === categoryId);
  renderFilteredProducts(filtered);
}

function renderFilteredProducts(filtered) {
  const container = document.getElementById('productContainer');
  container.innerHTML = '';

  if (filtered.length === 0) {
    container.innerHTML = '<p style="color: white; grid-column: 1/-1; text-align: center; padding: 40px;">Không có sản phẩm trong danh mục này</p>';
    return;
  }

  filtered.forEach(product => {
    const card = createProductCard(product);
    container.appendChild(card);
  });
}

function createProductCard(product) {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.onclick = () => {
    window.location.href = `product-detail.html?id=${product.id}`;
  };
  
  const image = (product.images && product.images.length > 0) ? product.images[0] : '';
  const price = product.price.toLocaleString('vi-VN') + ' VNĐ';
  
  // Color gradient SVG placeholder
  const colors = ['667eea', '764ba2', 'f093fb', 'f5576c', '4facfe', '00f2fe', '43e97b', '38f9d7'];
  const color1 = colors[product.id % colors.length];
  const color2 = colors[(product.id + 1) % colors.length];
  const placeholderSVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%' y1='0%' x2='100%' y2='100%'%3E%3Cstop offset='0%' style='stop-color:%23${color1};stop-opacity:1'/%3E%3Cstop offset='100%' style='stop-color:%23${color2};stop-opacity:1'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='300' height='200' fill='url(%23grad)'/%3E%3Ctext x='50%' y='50%' font-size='14' font-weight='bold' fill='white' text-anchor='middle' dominant-baseline='middle'%3E${product.title.substring(0, 20)}%3C/text%3E%3C/svg%3E`;
  
  const imgTag = document.createElement('img');
  imgTag.src = image || placeholderSVG;
  imgTag.alt = product.title;
  imgTag.className = 'product-img';
  imgTag.onerror = function() {
    this.src = placeholderSVG;
  };
  
  const productImageDiv = document.createElement('div');
  productImageDiv.className = 'product-image';
  productImageDiv.appendChild(imgTag);
  
  const productInfoDiv = document.createElement('div');
  productInfoDiv.className = 'product-info';
  productInfoDiv.innerHTML = `
    <div class="product-category">${product.category.name}</div>
    <h3 class="product-title">${product.title}</h3>
    <p class="product-description">${product.description}</p>
    <div class="product-footer">
      <span class="product-price">${price}</span>
      <button class="btn-add-cart" onclick="event.stopPropagation(); addToCart(${product.id})">Thêm vào giỏ</button>
    </div>
  `;
  
  card.appendChild(productImageDiv);
  card.appendChild(productInfoDiv);
  
  return card;
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  let cart = JSON.parse(localStorage.getItem('cart')) || [];
  const existingItem = cart.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity++;
  } else {
    cart.push({
      id: product.id,
      title: product.title,
      price: product.price,
      image: (product.images && product.images.length > 0) ? product.images[0] : '',
      quantity: 1
    });
  }

  localStorage.setItem('cart', JSON.stringify(cart));
  alert(`${product.title} đã được thêm vào giỏ hàng!`);
  updateCartCount();
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem('cart')) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountElement = document.getElementById('cartCount');
  if (cartCountElement) {
    cartCountElement.textContent = count;
  }
}

document.addEventListener('DOMContentLoaded', function() {
  renderCategories();
  updateCartCount();
});
