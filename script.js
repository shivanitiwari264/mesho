
  // ===============================
  // Initialize AOS
  // ===============================
  AOS.init({ duration: 1000 });

  // ===============================
  // Flash Sale Countdown Timer
  // ===============================
  let timeLeft = 60 * 60; // 60 minutes in seconds
  const timerElement = document.getElementById('timer');

  function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    if (timeLeft > 0) timeLeft--;
    else clearInterval(timerInterval);
  }
  const timerInterval = setInterval(updateTimer, 1000);
  updateTimer();

  // ===============================
  // Newsletter Subscription
  // ===============================
  document.querySelector('.newsletter button').addEventListener('click', () => {
    const email = document.querySelector('.newsletter input').value.trim();
    if (email) {
      alert('Thank you for subscribing! Check your email for 10% off.');
      document.querySelector('.newsletter input').value = '';
    } else {
      alert('Please enter a valid email address.');
    }
  });

  // ===============================
  // Cart Management
  // ===============================
  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  function updateCartCount() {
    document.getElementById('cartCount').textContent = cart.length;
  }

  function addToCart(name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) existing.qty += 1;
    else cart.push({ name, price, qty: 1 });

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert(`${name} added to cart!`);
  }

  function removeFromCart(name) {
    cart = cart.filter(item => item.name !== name);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
  }

  function renderCart() {
    const container = document.getElementById('cartItems');
    container.innerHTML = '';
    let total = 0;
    if (cart.length === 0) container.innerHTML = '<p>Your cart is empty.</p>';

    cart.forEach(item => {
      total += item.price * item.qty;
      const div = document.createElement('div');
      div.className = 'd-flex justify-content-between align-items-center mb-2';
      div.innerHTML = `
        <span>${item.name} x ${item.qty}</span>
        <span>₹${item.price * item.qty} <i class="fa fa-trash text-danger" style="cursor:pointer;" onclick="removeFromCart('${item.name}')"></i></span>
      `;
      container.appendChild(div);
    });
    document.getElementById('cartTotal').textContent = total;
  }

  function openCart() {
    renderCart();
    new bootstrap.Offcanvas(document.getElementById('cartOffcanvas')).show();
  }

  updateCartCount();

  // ===============================
  // Wishlist Management
  // ===============================
  let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

  function updateWishlistCount() {
    document.getElementById('wishlistCount').textContent = wishlist.length;
  }

  function toggleWishlist(name, price, img) {
    const existing = wishlist.find(item => item.name === name);
    if (existing) {
      wishlist = wishlist.filter(item => item.name !== name);
      alert(`${name} removed from wishlist`);
    } else {
      wishlist.push({ name, price, img });
      alert(`${name} added to wishlist`);
    }
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    updateWishlistCount();
  }

  function openWishlist() {
    const container = document.getElementById('wishlistItems');
    container.innerHTML = '';
    if (wishlist.length === 0) container.innerHTML = '<p>Your wishlist is empty.</p>';

    wishlist.forEach(item => {
      const div = document.createElement('div');
      div.className = 'd-flex justify-content-between align-items-center mb-2';
      div.innerHTML = `
        <img src="${item.img}" width="50" height="50" style="object-fit:cover; border-radius:5px;">
        <span>${item.name} - ₹${item.price}</span>
        <i class="fa fa-trash text-danger" style="cursor:pointer;" onclick="toggleWishlist('${item.name}',${item.price},'${item.img}')"></i>
      `;
      container.appendChild(div);
    });
    new bootstrap.Offcanvas(document.getElementById('wishlistOffcanvas')).show();
  }

  updateWishlistCount();

  // ===============================
  // Quick View Modal
  // ===============================
  function openQuickView(name, price, img) {
    document.getElementById('quickViewName').textContent = name;
    document.getElementById('quickViewLabel').textContent = name;
    document.getElementById('quickViewPrice').textContent = `₹${price}`;
    document.getElementById('quickViewImg').src = img;
    document.getElementById('quickViewQty').value = 1;

    document.getElementById('quickViewAddBtn').onclick = () => {
      const qty = parseInt(document.getElementById('quickViewQty').value);
      for (let i = 0; i < qty; i++) addToCart(name, price);
      bootstrap.Modal.getInstance(document.getElementById('quickViewModal')).hide();
    };

    new bootstrap.Modal(document.getElementById('quickViewModal')).show();
  }

  // ===============================
  // User Login/Signup
  // ===============================
  let users = JSON.parse(localStorage.getItem('users')) || [];
  let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

  function openLoginModal() {
    new bootstrap.Modal(document.getElementById('loginModal')).show();
  }

  function signup() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    if (!email || !password) { alert('Enter email and password'); return; }

    if (users.find(u => u.email === email)) { alert('User already exists, please login.'); return; }

    users.push({ email, password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Signup successful! Please login.');
  }

  function login() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      currentUser = { email };
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
      document.getElementById('userName').textContent = email.split('@')[0];
      alert('Login successful!');
      bootstrap.Modal.getInstance(document.getElementById('loginModal')).hide();
    } else alert('Invalid credentials');
  }

  function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    document.getElementById('userName').textContent = '';
    alert('Logged out successfully!');
  }

  if (currentUser) document.getElementById('userName').textContent = currentUser.email.split('@')[0];

  // ===============================
  // Checkout & Place Order
  // ===============================
  function openCheckout() {
    const container = document.getElementById('checkoutItems');
    container.innerHTML = '';
    let total = 0;

    if (cart.length === 0) container.innerHTML = '<p>Your cart is empty.</p>';

    cart.forEach(item => {
      total += item.price * item.qty;
      const div = document.createElement('div');
      div.className = 'd-flex justify-content-between mb-2';
      div.textContent = `${item.name} x ${item.qty} - ₹${item.price * item.qty}`;
      container.appendChild(div);
    });

    document.getElementById('checkoutTotal').textContent = total;
    new bootstrap.Modal(document.getElementById('checkoutModal')).show();
  }

  function placeOrder() {
    const name = document.getElementById('shippingName').value.trim();
    const address = document.getElementById('shippingAddress').value.trim();
    const phone = document.getElementById('shippingPhone').value.trim();

    if (!name || !address || !phone) { alert('Please fill all shipping details.'); return; }

    alert(`Thank you ${name}! Your order has been placed successfully.`);
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    bootstrap.Modal.getInstance(document.getElementById('checkoutModal')).hide();
  }
function payNow(){
  document.getElementById("loader").style.display="flex";

  setTimeout(()=>{
    window.location.href="success.html";
  },2500);
}

function downloadInvoice(){
  alert("Invoice downloaded successfully (Demo)");
}
function payNow() {
    // Disable button & show loading
    const btn = document.querySelector(".btn-pay");
    btn.innerHTML = `<i class="fa fa-spinner fa-spin"></i> Processing Payment...`;
    btn.disabled = true;

    // Fake payment processing delay
    setTimeout(() => {
        // Redirect to success page
        window.location.href = "success.html";
    }, 2500);
}

