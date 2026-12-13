
console.log('JavaScript is working');

let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let order = JSON.parse(localStorage.getItem('order') || '[]');

const nav = document.querySelector('nav');

console.log(nav);

if (nav) {
const themeBtn = document.createElement('button');
themeBtn.textContent = 'Mode';
themeBtn.id = 'theme';
themeBtn.classList.add('nav-btn');
nav.append(themeBtn);

themeBtn.addEventListener('click', function() {
const dark = document.body.classList.toggle('dark');

const box = document.getElementById('box');

if (box) {
box.style.setProperty('--accent', dark ? 'gold' : 'teal');

}
});
}

const products = document.querySelectorAll('.card');

console.log(products.length);

if (products.length > 0 && nav) {

const orderBtn = document.createElement('button');
orderBtn.textContent = 'Order (0)';
orderBtn.classList.add('nav-btn');
nav.append(orderBtn);

const cartBtn = document.createElement('button');
cartBtn.textContent = 'Cart (0)';
cartBtn.classList.add('nav-btn');
nav.append(cartBtn);

const clearCartBtn = document.createElement('button');
clearCartBtn.textContent = 'Clear Cart';
clearCartBtn.classList.add('nav-btn');
nav.append(clearCartBtn);

function render() {

orderBtn.textContent = 'Order (' + order.length + ')';
cartBtn.textContent = 'Cart (' + cart.length + ')';
localStorage.setItem('order', JSON.stringify(order));
localStorage.setItem('cart', JSON.stringify(cart));
}

render();

const firstProduct = products[0];
const title = firstProduct.querySelector('h2, h3, h4, h5, .card-title');

if (title) {
console.log(title.parentElement);
console.log(title.parentElement.children);
console.log(title.closest('.row'));
console.log(title.nextElementSibling);
}

const template = document.getElementById('welcomeTemplate');

if (template) {
const welcome = template.content.cloneNode(true);

const message = welcome.querySelector('.welcome-message');

if (message) {
const closeBtn = document.createElement('button');
closeBtn.textContent = 'Close';

closeBtn.addEventListener('click', function() {
message.remove();
});

message.append(closeBtn);
}

nav.append(welcome);
}

orderBtn.setAttribute('title', 'Show your order');
orderBtn.dataset.size = 'large';

orderBtn.classList.add('primary');
orderBtn.classList.remove('primary');

const on = orderBtn.classList.toggle('selected');
console.log(on);
console.log(orderBtn.outerHTML);

const search = document.getElementById('search');

if (search) {
search.addEventListener('input', function() {
 const term = search.value.toLowerCase();

products.forEach(function(product) {
const productName = product.textContent.toLowerCase();
 product.hidden = !productName.includes(term);
});
 });

search.addEventListener('keydown', function(e) {
if (e.key === 'Escape') {
search.value = '';

products.forEach(function(product) {
product.hidden = false;
});
}
});
}

products.forEach(function(product) {
const fragment = document.createDocumentFragment();

const addBtn = document.createElement('button');
addBtn.textContent = 'Add';
addBtn.classList.add('add-btn');
fragment.append(addBtn);

const cardCartBtn = document.createElement('button');
cardCartBtn.textContent = 'Cart 🛒';
cardCartBtn.classList.add('cart-btn');
fragment.append(cardCartBtn);

const removeBtn = document.createElement('button');
removeBtn.textContent = 'Remove';
removeBtn.classList.add('remove-btn');
fragment.append(removeBtn);

product.append(fragment);
});

const productsContainer = document.querySelector('.row');

if (productsContainer) {
productsContainer.addEventListener('click', function(e) {
const button = e.target.closest('button');

if (!button) return;

const product = button.closest('.card');

if (!product) return;

const title = product.querySelector('h2, h3, h4, h5, .card-title');

if (!title) return;

const productName = title.textContent;

if (button.classList.contains('add-btn')) {
order.push(productName);
render();

console.log('Product added to Order');
console.log(order);

button.textContent = 'Added';
}

if (button.classList.contains('cart-btn')) {
cart.push(productName);
render();

console.log('Product added to Cart');
console.log(cart);

button.textContent = 'Added 🛒';
}
if (button.classList.contains('remove-btn')) {
const index = order.indexOf(productName);

if (index !== -1) {
order.splice(index, 1);
render();

console.log('Product removed from Order');

const addButton = product.querySelector('.add-btn');

if (!order.includes(productName)) {
addButton.textContent = 'Add';
}
} else {
console.log('Product not found in Order');
}
}
});
}

cartBtn.addEventListener('click', function() {
alert(cart.length === 0 ? 'Cart is empty' : cart.join('\n'));
});

clearCartBtn.addEventListener('click', function() {
if (cart.length === 0) {
alert('Cart is already empty');
} else if (confirm('Do you want to clear the cart?')) {
cart = [];
render();

products.forEach(function(product) {
const cardCartBtn = product.querySelector('.cart-btn');

if (cardCartBtn) {
cardCartBtn.textContent = 'Cart 🛒';
}
});

alert('Cart cleared successfully');
}
});

orderBtn.addEventListener('click', function() {
alert(order.length === 0 ? 'Order is empty' : order.join('\n'));
});
}

const contactForm = document.getElementById('contactForm');

if (contactForm) {
const formMessage = document.getElementById('formMessage');

if (formMessage) {
contactForm.addEventListener('submit', function(e) {
e.preventDefault();

const formData = new FormData(contactForm);

const name = formData.get('fullname').trim();
const email = formData.get('email').trim();
const message = formData.get('message').trim();

const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

if (name === '') {
formMessage.textContent = 'Please enter your name';
formMessage.style.color = 'red';
} else if (!emailPattern.test(email)) {
formMessage.textContent = 'Please enter a valid email';
formMessage.style.color = 'red';
} else if (message === '') {
formMessage.textContent = 'Please write your message';
formMessage.style.color = 'red';
} else {
formMessage.textContent = 'Thank you, ' + name + '! Your message has been sent.';
formMessage.style.color = 'green';

contactForm.reset();
}
});
}
}
