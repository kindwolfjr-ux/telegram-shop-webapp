
// Продукты (две карточки)
const products = [
  {
    id: 1,
    name: "Катушка рыболовная",
    price: 1500,
    description: "Надёжная катушка для начинающих и профи.",
    seller: "test_seller",
    img: "https://picsum.photos/seed/reel/400/300"
  },
  {
    id: 2,
    name: "Удочка телескопическая",
    price: 2200,
    description: "Лёгкая и прочная, длина 2.7 м.",
    seller: "test_seller",
    img: "https://picsum.photos/seed/rod/400/300"
  }
];

let cart = [];

function formatPrice(p) {
  return p + " ₽";
}

function renderProducts() {
  const container = document.getElementById('products');
  container.innerHTML = ""; // очистка перед рендером
  products.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>${p.description}</p>
      <div class="price">${formatPrice(p.price)}</div>
      <div class="actions">
        <button class="add" data-id="${p.id}">Добавить в корзину</button>
        <a class="contact" href="https://t.me/${p.seller}" target="_blank">Связаться с продавцом</a>
      </div>
    `;
    container.appendChild(card);
  });
}

function updateCartUI() {
  document.getElementById('cartCount').textContent = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById('total').textContent = formatPrice(total);
}

document.addEventListener('click', e => {
  if (e.target.classList.contains('add')) {
    const id = +e.target.dataset.id;
    const product = products.find(p => p.id === id);
    if (product) {
      cart.push(product);
      updateCartUI();
    }
  }
});

function sendOrder() {
  if (cart.length === 0) {
    alert("Корзина пуста");
    return;
  }
  alert("Заказ готов к отправке (тест)");
}

window.addEventListener('load', () => {
  renderProducts();
  document.getElementById('sendOrder').addEventListener('click', sendOrder);
});

