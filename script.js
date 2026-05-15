/* ── TAILWIND CONFIG ── */
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          playfair: ['"Playfair Display"', 'serif'],
          mono:     ['"Space Mono"', 'monospace'],
          fell:     ['"IM Fell English"', 'serif'],
        },
        colors: {
          chrome:        '#c0c0c0',
          'chrome-dark': '#888',
          'chrome-light':'#e8e8e8',
          obsidian:      '#080808',
        },
      }
    }
  };

  /* ── PRODUCT IMAGES ── */
  const productImages = {
    'obsidian-trench':  'https://res.cloudinary.com/dwvdersqm/image/upload/q_auto/f_auto/v1777231609/Picsart_26-04-26_16-31-12-595_ldgwu0.webp',
    'chrome-tee':       'https://res.cloudinary.com/dwvdersqm/image/upload/q_auto/f_auto/v1777231609/Picsart_26-04-26_16-31-12-595_ldgwu0.webp',
    'noir-denim':       'https://res.cloudinary.com/dwvdersqm/image/upload/q_auto/f_auto/v1777231609/Picsart_26-04-26_16-31-12-595_ldgwu0.webp',
    'obsidian-hoodie':  'https://res.cloudinary.com/dwvdersqm/image/upload/q_auto/f_auto/v1777231609/Picsart_26-04-26_16-31-12-595_ldgwu0.webp',
    'metal-jogger':     'https://res.cloudinary.com/dwvdersqm/image/upload/q_auto/f_auto/v1777231609/Picsart_26-04-26_16-31-12-595_ldgwu0.webp',
    'chrome-vest':      'https://res.cloudinary.com/dwvdersqm/image/upload/q_auto/f_auto/v1777231609/Picsart_26-04-26_16-31-12-595_ldgwu0.webp',
    'noir-cap':         'https://res.cloudinary.com/dwvdersqm/image/upload/q_auto/f_auto/v1777231609/Picsart_26-04-26_16-31-12-595_ldgwu0.webp',
    'chrome-bag':       'https://res.cloudinary.com/dwvdersqm/image/upload/q_auto/f_auto/v1777231609/Picsart_26-04-26_16-31-12-595_ldgwu0.webp',
  };

  /* ── INJECT PRODUCT IMAGES INTO CARDS ── */
  function injectProductImages() {
    document.querySelectorAll('.product-card[onclick]').forEach(card => {
      const match = (card.getAttribute('onclick') || '').match(/showDetail\('([^']+)'\)/);
      if (!match) return;
      const url = productImages[match[1]];
      if (!url) return;
      const placeholder = card.querySelector('.img-placeholder');
      if (!placeholder || placeholder.querySelector('img')) return;

      const img = document.createElement('img');
      img.src = url;
      img.alt = match[1];
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;display:block;position:absolute;inset:0;z-index:1;border-radius:inherit;';
      img.onerror = function() { this.style.display = 'none'; };
      placeholder.style.position = 'relative';
      placeholder.insertBefore(img, placeholder.firstChild);
    });
  }

  /* ── SCROLL FADE ── */
  const sfObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        sfObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  function initScrollFade() {
    document.querySelectorAll('.scroll-fade').forEach(el => sfObs.observe(el));
  }

  /* ── PAGE SYSTEM ── */
  function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.querySelectorAll('[id^="nav-"]').forEach(l => l.classList.remove('active'));
    const navEl = document.getElementById('nav-' + id);
    if (navEl) navEl.classList.add('active');
    // Close mobile menu if open
    document.getElementById('mobile-menu').classList.remove('open');
    setTimeout(() => {
      initScrollFade();
      injectProductImages();
    }, 100);
  }

  /* ── PRODUCT DATA ── */
  let selectedPaymentMethod = 'cod';

  const products = {
    'obsidian-trench':  { name: 'Obsidian Trench Coat',    price: 340, category: 'Outerwear',   desc: 'Sculpted from heavyweight wool-blend obsidian fabric. Dropped shoulder construction. Dual-lock closures.',  sizes: ['S','M','L','XL'] },
    'chrome-tee':       { name: 'Chrome Signature Tee',    price: 89,  category: 'Tops',        desc: '400gsm heavyweight cotton. Chrome Noir embroidered wordmark. Garment dyed in obsidian.',                   sizes: ['XS','S','M','L','XL'] },
    'noir-denim':       { name: 'Noir Washed Denim',        price: 195, category: 'Bottoms',     desc: '12oz selvedge denim, acid washed to a deep charcoal. Contrast stitching. Relaxed straight cut.',           sizes: ['28','30','32','34','36'] },
    'obsidian-hoodie':  { name: 'Obsidian Heavy Hoodie',    price: 245, category: 'Tops',        desc: 'French terry brushed interior. 580gsm weight. Kangaroo pocket with hidden zip. Dropped hem.',               sizes: ['S','M','L','XL'] },
    'metal-jogger':     { name: 'Metal Cargo Jogger',       price: 175, category: 'Bottoms',     desc: 'Twill cargo pockets. Tapered leg. Elasticated waist with internal drawcord. Chrome hardware.',              sizes: ['S','M','L','XL'] },
    'chrome-vest':      { name: 'Chrome Quilted Vest',      price: 215, category: 'Accessories', desc: 'Diamond-quilted shell. Chrome-finish zipper. Stand collar. Lightweight insulation.',                       sizes: ['S','M','L','XL'] },
    'noir-cap':         { name: 'Noir Six-Panel Cap',       price: 65,  category: 'Accessories', desc: 'Unstructured six-panel. Cotton twill. Embroidered chrome mark. Adjustable strapback.',                     sizes: ['One Size'] },
    'chrome-bag':       { name: 'Chrome Tote Bag',          price: 125, category: 'Accessories', desc: 'Heavyweight canvas. Chrome ring hardware. Zip interior pocket. Drop handles.',                              sizes: ['One Size'] },
  };

  let currentProduct = null;
  let currentSize = 'M';

  function showDetail(id) {
    const p = products[id];
    if (!p) return;

    currentProduct = { id, ...p };
    currentSize = p.sizes.includes('M') ? 'M' : p.sizes[0];

    document.getElementById('detail-name').textContent = p.name;
    document.getElementById('detail-price').textContent = '৳' + p.price;
    document.getElementById('detail-category').textContent = p.category;
    document.getElementById('detail-desc').textContent = p.desc;
    document.getElementById('detail-breadcrumb').textContent = p.name;

    // Size buttons
    document.getElementById('size-buttons').innerHTML = p.sizes.map((s, i) => `
      <button class="size-btn rounded-sm ${i === 0 ? 'selected' : ''}" onclick="selectSize(this,'${s}')">${s}</button>
    `).join('');
    currentSize = p.sizes[0];

    // Detail image
    const imgArea = document.getElementById('detail-main-img');
    imgArea.innerHTML = '';
    const url = productImages[id];
    if (url) {
      imgArea.classList.remove('no-image');
      const img = document.createElement('img');
      img.src = url;
      img.alt = p.name;
      img.onerror = () => { imgArea.classList.add('no-image'); };
      imgArea.appendChild(img);
    } else {
      imgArea.classList.add('no-image');
      imgArea.innerHTML = `<div class="flex flex-col items-center gap-3 opacity-30"><svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="rgba(192,192,192,.5)" stroke-width="1"><rect x="4" y="4" width="24" height="24" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M4 22l7-7 5 5 4-4 8 8"/></svg><span class="text-[8px] tracking-[0.2em] font-mono text-[var(--chrome-dark)] uppercase">Product Image</span></div>`;
    }

    showPage('detail');
  }

  function selectSize(btn, size) {
    document.querySelectorAll('#size-buttons .size-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    currentSize = size;
  }

  function addCurrentToCart() {
    if (!currentProduct) return;
    addToCart(currentProduct.id, currentProduct.name, currentProduct.price, currentSize);
  }

  /* ── SHOP FILTER ── */
  function filterProducts(cat, btn) {
    document.querySelectorAll('#shop-grid .product-card').forEach(card => {
      const c = card.dataset.category || '';
      card.style.display = (cat === 'all' || c === cat) ? '' : 'none';
    });
    document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
  }

  /* ── CART ── */
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem('chromeNoirCart')) || []; } catch(e) { cart = []; }

  function saveCart() {
    try { localStorage.setItem('chromeNoirCart', JSON.stringify(cart)); } catch(e) {}
  }

  function openCart() {
    document.getElementById('cart-sidebar').classList.add('open');
    document.getElementById('cart-overlay').classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCart() {
    document.getElementById('cart-sidebar').classList.remove('open');
    document.getElementById('cart-overlay').classList.remove('open');
    document.body.style.overflow = '';
  }

  function addToCart(id, name, price, size) {
    const key = id + '_' + size;
    const existing = cart.find(i => i.key === key);
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ key, id, name, price, size, qty: 1 });
    }
    saveCart();
    updateCartUI();
    openCart();
  }

  function changeQty(key, delta) {
    const item = cart.find(i => i.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.key !== key);
    saveCart();
    updateCartUI();
  }

  function updateCartUI() {
    const totalItems = cart.reduce((s, i) => s + i.qty, 0);
    const totalPrice = cart.reduce((s, i) => s + i.price * i.qty, 0);

    const countEl = document.getElementById('cart-count');
    if (totalItems > 0) {
      countEl.textContent = totalItems;
      countEl.classList.remove('hidden');
    } else {
      countEl.classList.add('hidden');
    }

    document.getElementById('cart-total').textContent = '৳' + totalPrice;

    const cartItems = document.getElementById('cart-items');
    const empty = document.getElementById('cart-empty');

    if (cart.length === 0) {
      empty.style.display = 'flex';
      // Only keep the empty div in cart-items
      const existingItems = cartItems.querySelectorAll(':not(#cart-empty)');
      existingItems.forEach(el => el.remove());
      return;
    }

    empty.style.display = 'none';

    // Remove old item rows (keep #cart-empty)
    const existingItems = cartItems.querySelectorAll(':not(#cart-empty)');
    existingItems.forEach(el => el.remove());

    cart.forEach(item => {
      const div = document.createElement('div');
      div.className = 'border border-[rgba(192,192,192,.12)] rounded-xl p-4';
      div.innerHTML = `
        <div class="flex justify-between items-start mb-3">
          <div>
            <h4 class="text-sm text-white font-mono">${item.name}</h4>
            <p class="text-xs text-[var(--chrome-dark)] font-mono">Size: ${item.size}</p>
          </div>
          <p class="text-sm text-white font-mono ml-4">$${item.price}</p>
        </div>
        <div class="flex items-center gap-3">
          <button class="qty-btn" onclick="changeQty('${item.key}', -1)">−</button>
          <span class="text-sm font-mono text-white">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty('${item.key}', 1)">+</button>
        </div>
      `;
      cartItems.appendChild(div);
    });
  }

  /* ── INIT ── */
  document.addEventListener('DOMContentLoaded', () => {
    initScrollFade();
    injectProductImages();
    updateCartUI();
  });

// MOBILE NAVIGATION
function openMobileMenu(){
  document.getElementById('mobile-menu').classList.add('open');
  document.getElementById('mobile-menu-overlay').classList.add('open');
  document.body.style.overflow='hidden';
}

function closeMobileMenu(){
  document.getElementById('mobile-menu').classList.remove('open');
  document.getElementById('mobile-menu-overlay').classList.remove('open');
  document.body.style.overflow='';
}

// FAQ ACCORDION
document.addEventListener('click', function(e){
  if(e.target.classList.contains('faq-question')){
    const item = e.target.parentElement;
    item.classList.toggle('active');
  }
});

// CHECKOUT BUTTON
// ── NOIR LUXE PREMIUM CHECKOUT LOGIC ──

let selectedPayment = 'cod';

function goToCheckout() {
    if (cart.length === 0) return alert("Selection is empty.");
    closeCart();
    renderCheckoutSummary();
    showPage('checkout');
}

function renderCheckoutSummary() {
    const list = document.getElementById('chk-items-list');
    const subtotalDisplay = document.getElementById('chk-subtotal');
    let subtotal = 0;
    
    list.innerHTML = cart.map(item => {
        subtotal += (item.price * item.qty);
        return `
            <div class="flex gap-6 items-start">
                <img src="${item.img || productImages[item.id]}" style="width: 110px; height: 140px; object-fit: cover; border: 1px solid rgba(255,255,255,0.08);">
                <div class="flex-1">
                    <h2 class="font-playfair text-white text-lg uppercase mb-2">${item.name}</h2>
                    <p class="font-playfair italic text-zinc-500 text-sm">Quantity: ${item.qty}</p>
                    <p class="font-playfair italic text-zinc-500 text-sm">Size: ${item.size}</p>
                    <h3 class="text-white text-md mt-3">${(item.price * item.qty).toLocaleString()} TK</h3>
                </div>
            </div>
        `;
    }).join('');

    subtotalDisplay.innerText = subtotal.toLocaleString() + ' TK';
    updateCheckoutFinancials();
}

function updateCheckoutFinancials() {
    let subtotal = cart.reduce((s, i) => s + (i.price * i.qty), 0);
    const div = document.getElementById('form-division').value;
    const fee = div === 'Dhaka' ? 80 : 150;
    
    document.getElementById('chk-shipping').innerText = fee + ' TK';
    document.getElementById('chk-grand-total').innerText = (subtotal + fee).toLocaleString() + ' TK';
}

function setPaymentMethod(el, method) {
    document.querySelectorAll('.payment-card').forEach(c => {
        c.classList.remove('active');
        c.style.opacity = '0.5';
        c.style.borderColor = 'rgba(255,255,255,0.1)';
    });
    el.classList.add('active');
    el.style.opacity = '1';
    el.style.borderColor = 'white';
    selectedPayment = method;
}

function handleCheckout() {
    const fields = ['form-name', 'form-email', 'form-phone', 'form-address'];
    let valid = true;

    fields.forEach(id => {
        const el = document.getElementById(id);
        if(!el.value) {
            el.style.borderColor = '#ff4444';
            valid = false;
        } else {
            el.style.borderColor = 'rgba(255,255,255,0.1)';
        }
    });

    if(!valid) return alert("Please fill all details.");

    if(selectedPayment === 'bkash' || selectedPayment === 'nagad') {
        const modal = document.getElementById('bkash-modal');
        const box = document.getElementById('modal-box');
        modal.style.display = 'flex';
        box.style.background = selectedPayment === 'bkash' ? '#d12053' : '#f7941d';
        document.getElementById('modal-title').innerText = selectedPayment.toUpperCase();
    } else {
        finalizeOrder();
    }
}

function redirectToApp() {
    const phone = document.getElementById('form-phone').value;
    const total = document.getElementById('chk-grand-total').innerText;
    window.location.href = `${selectedPayment}://payment?number=${phone}&amount=${total}`;
    setTimeout(finalizeOrder, 2000);
}

function finalizeOrder() {
    document.getElementById('bkash-modal').style.display = 'none';
    cart = [];
    saveCart();
    updateCartUI();
    showPage('orders');
}

function closeModal() {
    document.getElementById('bkash-modal').style.display = 'none';
}

// Map the old cart buttons to the new function
document.addEventListener('click', function(e) {
    if(e.target.classList.contains('checkout-btn')) {
        goToCheckout();
    }
});


// FIXED NAVIGATION
function openMobileMenu(){
  const menu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('mobile-menu-overlay');

  menu.classList.add('open');
  overlay.classList.add('open');
}

function closeMobileMenu(){
  const menu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('mobile-menu-overlay');

  menu.classList.remove('open');
  overlay.classList.remove('open');
}

// BUY NOW
function buyNow(id,name,price,size){
  addToCart(id,name,price,size);

  closeCart();

  setTimeout(()=>{
    showPage('checkout');

    const total = cart.reduce((s,i)=>s+(i.price*i.qty),0);
    const items = cart.map(i=>i.name).join(', ');

    const productName = document.getElementById('checkout-product-name');
    const totalPrice = document.getElementById('checkout-total-price');

    if(productName) productName.textContent = items;
    if(totalPrice) totalPrice.textContent = '৳' + total;
  },300);
}

// CHECKOUT BUTTON INSIDE CART
document.addEventListener('click',function(e){
  if(e.target.classList.contains('checkout-btn')){
    closeCart();

    setTimeout(()=>{
      showPage('checkout');

      const total = cart.reduce((s,i)=>s+(i.price*i.qty),0);
      const items = cart.map(i=>i.name).join(', ');

      const productName = document.getElementById('checkout-product-name');
      const totalPrice = document.getElementById('checkout-total-price');

      if(productName) productName.textContent = items;
      if(totalPrice) totalPrice.textContent = '৳' + total;
    },300);
  }
});


// BUY NOW FROM DETAIL PAGE
function buyNowCurrent(){
  if(!currentProduct) return;

  addToCart(currentProduct.id,currentProduct.name,currentProduct.price,currentSize);

  showPage('checkout');

  const total = cart.reduce((s,i)=>s+(i.price*i.qty),0);
  const items = cart.map(i=>i.name).join(', ');

  const productName = document.getElementById('checkout-product-name');
  const totalPrice = document.getElementById('checkout-total-price');

  if(productName) productName.textContent = items;
  if(totalPrice) totalPrice.textContent = '৳' + total;
}

// PAYMENT SWITCH
document.addEventListener('click',function(e){

  if(e.target.classList.contains('payment-option')){

    document.querySelectorAll('.payment-option').forEach(el=>{
      el.classList.remove('active-payment');
    });

    e.target.classList.add('active-payment');
  }
});

// ORDER CONFIRMATION
document.addEventListener('submit',function(e){

  if(e.target.classList.contains('checkout-form')){
    e.preventDefault();

    const inputs = e.target.querySelectorAll('input');

    const name = inputs[0].value;
    const address = inputs[1].value;
    const phone = inputs[2].value;

    const payment = document.querySelector('.payment-option.active-payment')?.textContent || 'Cash on Delivery';

    document.getElementById('tracking-name').textContent = name;
    document.getElementById('tracking-address').textContent = address;
    document.getElementById('tracking-phone').textContent = phone;
    document.getElementById('tracking-payment').textContent = payment;

    const items = cart.map(i=>i.name).join(', ');
    document.getElementById('tracking-product').textContent = items;

    if(payment.includes('bKash')){
      window.open('https://www.bkash.com/', '_blank');
    }

    alert('Order Confirmed Successfully!');

    showPage('orders');
  }
});
