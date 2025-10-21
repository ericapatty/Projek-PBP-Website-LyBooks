var $grid = $('.collection-list').isotope({});

$('.filter-button-group').on('click', 'button', function () {
  var filterValue = $(this).attr('data-filter');
  resetFilterBtns();
  $(this).addClass('active-filter-btn');
  $grid.isotope({ filter: filterValue });
});

var filterBtns = $('.filter-button-group button');
function resetFilterBtns() {
  filterBtns.each(function () {
    $(this).removeClass('active-filter-btn');
  });
}

var $grid = $('.collection-list').isotope({
  itemSelector: '.col-md-6, .col-lg-4, .col-xl-3',
  layoutMode: 'fitRows'
});

let cart = [];
const cartSidebar = document.getElementById('cart-sidebar');
const cartItems = document.getElementById('cart-items');
const checkoutBtn = document.getElementById('checkout-btn');
const cartIcon = document.querySelector('.fa-shopping-cart');
if (cartIcon) {
  cartIcon.addEventListener('click', () => {
    cartSidebar.classList.toggle('active');
  });
}

const addToCartButtons = document.querySelectorAll('.collection .btn-primary');
addToCartButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();

    
    const card = btn.closest('[class*="col-"]');
    if (!card) return;

    const titleElement = card.querySelector('p');
    const priceElement = card.querySelector('.fw-bold');

    if (titleElement && priceElement) {
      const title = titleElement.innerText;
      const price = priceElement.innerText;

      cart.push({ title, price });
      updateCart();
    }
  });
});

function updateCart() {
  cartItems.innerHTML = '';

  if (cart.length === 0) {
    cartItems.innerHTML = '<li>Your cart is empty.</li>';
    document.getElementById('cart-total').innerText = '$0.00';
    return;
  }

  let total = 0;
  cart.forEach((item, index) => {
    const numericPrice = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    total += numericPrice;

    const li = document.createElement('li');
    li.innerHTML = `
      ${item.title} <span>${item.price}</span>
      <button class="remove-btn" data-index="${index}">&times;</button>
    `;
    cartItems.appendChild(li);
  });

  document.getElementById('cart-total').innerText = `$${total.toFixed(2)}`;
  const removeButtons = document.querySelectorAll('.remove-btn');
  removeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.getAttribute('data-index');
      cart.splice(index, 1);
      updateCart();
    });
  });
}

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty!');
  } else {
    alert('Checkout successful! Thank you for your purchase!');
    cart = [];
    updateCart();
    cartSidebar.classList.remove('active');
  }
});

const closeCartBtn = document.getElementById('close-cart');
if (closeCartBtn) {
  closeCartBtn.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
  });
}

