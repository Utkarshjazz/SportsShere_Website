// Simple cart functionality using localStorage
// Designed for beginners: clear functions, minimal dependencies

function formatPrice(n){
  return '₹' + Number(n).toLocaleString();
}

function getCart(){
  try{
    return JSON.parse(localStorage.getItem('ss_cart') || '[]');
  } catch(e){ return []; }
}

function saveCart(cart){
  localStorage.setItem('ss_cart', JSON.stringify(cart));
}

function updateCartCount(){
  const countEl = document.getElementById('cart-count');
  if(!countEl) return;
  const cart = getCart();
  const total = cart.reduce((s,i)=> s + (i.qty||1), 0);
  countEl.textContent = total;
}

function addToCart(item, options = {}){
  const cart = getCart();
  const found = cart.find(i => i.name === item.name);
  if(found){ found.qty = (found.qty || 1) + 1; }
  else { item.qty = 1; cart.push(item); }
  saveCart(cart);
  updateCartCount();
  // simple feedback unless caller asks for a silent add
  if(!options.silent){
    alert(item.name + ' added to cart');
  }
}

function buyNow(item){
  addToCart(item, { silent: true });
  window.location.href = 'checkout.html';
}

function removeItem(index){
  const cart = getCart();
  cart.splice(index,1);
  saveCart(cart);
  renderCart();
  updateCartCount();
}

function changeQty(index, delta){
  const cart = getCart();
  if(!cart[index]) return;
  cart[index].qty = Math.max(1, (cart[index].qty||1) + delta);
  saveCart(cart);
  renderCart();
  updateCartCount();
}

function clearCart(){ saveCart([]); updateCartCount(); }

function renderCart(){
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  if(!container) return;
  const cart = getCart();
  container.innerHTML = '';
  if(cart.length === 0){
    container.innerHTML = '<div class="cart-empty">Your cart is empty.</div>';
    if(totalEl) totalEl.textContent = 'Total: ₹0';
    return;
  }
  let total = 0;
  const wrap = document.createElement('div');
  wrap.className = 'cart-items-wrap';
  cart.forEach((it, idx) => {
    const row = document.createElement('div');
    row.className = 'cart-item';

    const left = document.createElement('div');
    left.className = 'cart-item-left';

    const image = document.createElement('img');
    image.className = 'cart-item-image';
    image.src = it.image || 'https://images.unsplash.com/photo-1524578271613-6b0f8f0c7c5f?w=300';
    image.alt = it.name;

    const textWrap = document.createElement('div');
    const name = document.createElement('div');
    name.className = 'cart-item-name';
    name.textContent = it.name;
    const qtyText = document.createElement('div');
    qtyText.className = 'cart-item-meta';
    qtyText.textContent = 'Quantity: ' + (it.qty || 1);
    textWrap.appendChild(name);
    textWrap.appendChild(qtyText);
    left.appendChild(image);
    left.appendChild(textWrap);

    const controls = document.createElement('div');
    controls.style.display = 'flex';
    controls.style.gap = '8px';
    controls.style.alignItems = 'center';
    controls.style.flexWrap = 'wrap';

    const minus = document.createElement('button');
    minus.textContent = '-';
    minus.onclick = () => changeQty(idx, -1);

    const qty = document.createElement('span');
    qty.textContent = it.qty || 1;
    qty.style.minWidth = '22px';
    qty.style.textAlign = 'center';

    const plus = document.createElement('button');
    plus.textContent = '+';
    plus.onclick = () => changeQty(idx, +1);

    const price = document.createElement('div');
    price.textContent = formatPrice((it.price || 0) * (it.qty || 1));
    price.style.marginLeft = '12px';

    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.onclick = () => removeItem(idx);

    controls.appendChild(minus);
    controls.appendChild(qty);
    controls.appendChild(plus);
    controls.appendChild(price);
    controls.appendChild(remove);

    row.appendChild(left);
    row.appendChild(controls);
    wrap.appendChild(row);

    total += (it.price || 0) * (it.qty || 1);
  });
  container.appendChild(wrap);
  if(totalEl) totalEl.textContent = 'Total: ' + formatPrice(total);
}

// Wire buttons on pages
document.addEventListener('DOMContentLoaded', function(){
  // Add to Cart buttons
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', function(){
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price || 0);
      const image = btn.dataset.image || '';
      addToCart({ name, price, image });
    });
  });

  // Description buttons
  document.querySelectorAll('.description-btn').forEach(btn => {
    btn.addEventListener('click', function(){
      const targetId = btn.dataset.target;
      const card = btn.closest('.product-card');
      const desc = document.getElementById(targetId);
      if(!card || !desc) return;
      const open = card.classList.toggle('show-description');
      btn.textContent = open ? 'Hide Description' : 'View Description';
    });
  });

  // Buy Now buttons on the home products section
  document.querySelectorAll('.buy-now').forEach(btn => {
    btn.addEventListener('click', function(){
      buyNow({
        name: btn.dataset.name,
        price: Number(btn.dataset.price || 0),
        image: btn.dataset.image || ''
      });
    });
  });

  // Shop Now scroll
  const shop = document.getElementById('shop-now');
  if(shop){ shop.addEventListener('click', ()=>{
    const p = document.getElementById('products');
    if(p) p.scrollIntoView({behavior:'smooth'});
  }); }

  // Contact form handler (simple)
  const cbtn = document.getElementById('contact-send');
  if(cbtn){
    cbtn.addEventListener('click', ()=>{
      const name = document.getElementById('contact-name').value || '';
      const email = document.getElementById('contact-email').value || '';
      const msg = document.getElementById('contact-message').value || '';
      if(!name || !email || !msg){ alert('Please fill all fields'); return; }
      alert('Thanks ' + name + '! We received your message.');
      // clear
      document.getElementById('contact-name').value = '';
      document.getElementById('contact-email').value = '';
      document.getElementById('contact-message').value = '';
    });
  }

  // Cart page rendering
  renderCart();

  // Checkout button on cart page
  const goCheckout = document.getElementById('go-checkout');
  if(goCheckout){
    goCheckout.addEventListener('click', ()=>{
      const cart = getCart();
      if(cart.length === 0){ alert('Your cart is empty'); return; }
      window.location.href = 'checkout.html';
    });
  }

  // Checkout page: render order summary
  const summary = document.getElementById('order-summary');
  if(summary){
    const cart = getCart();
    if(cart.length === 0){ summary.innerHTML = '<p>Your cart is empty.</p>'; }
    else{
      let html = '<ul>';
      let total = 0;
      cart.forEach(it=>{ html += '<li>'+ (it.qty||1) + ' x ' + it.name + ' - ' + formatPrice((it.price||0)*(it.qty||1)) + '</li>'; total += (it.price||0)*(it.qty||1); });
      html += '</ul>';
      html += '<p><strong>Total: ' + formatPrice(total) + '</strong></p>';
      summary.innerHTML = html;
    }
  }

  // Place order handler
  const place = document.getElementById('place-order');
  if(place){
    place.addEventListener('click', ()=>{
      const name = document.getElementById('order-name').value || '';
      const email = document.getElementById('order-email').value || '';
      if(!name || !email){ alert('Please enter name and email'); return; }
      // In a real app we'd send this to server. Here we simulate success.
      alert('Thank you, ' + name + '! Your order has been placed.');
      clearCart();
      window.location.href = 'index.html';
    });
  }

  // initial cart count
  updateCartCount();
});
