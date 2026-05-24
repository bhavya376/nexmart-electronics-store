// ─── DATA ───
const products = [
  { id:1, name:'MacBook Pro 14" M3', cat:'Laptops & PCs', price:179999, oldPrice:199999, emoji:'💻', rating:4.9, reviews:312, badge:'New', desc:'The MacBook Pro 14" with M3 chip delivers incredible performance for pros. Liquid Retina XDR display, 18-hour battery life, and blazing-fast unified memory.', specs:[['Processor','Apple M3 Pro'],['RAM','18GB Unified'],['Storage','512GB SSD'],['Display','14.2" Retina XDR'],['Battery','18 hours']] },
  { id:2, name:'Samsung Galaxy S24 Ultra', cat:'Smartphones', price:124999, oldPrice:134999, emoji:'📱', rating:4.8, reviews:528, badge:'Hot', desc:'Galaxy S24 Ultra features Galaxy AI, a 200MP camera, and the embedded S Pen. The most powerful Galaxy smartphone ever made.', specs:[['Processor','Snapdragon 8 Gen 3'],['RAM','12GB'],['Storage','256GB'],['Display','6.8" Dynamic AMOLED 2X'],['Camera','200MP']] },
  { id:3, name:'Sony WH-1000XM5', cat:'Audio', price:29999, oldPrice:34999, emoji:'🎧', rating:4.8, reviews:1024, badge:'Sale', desc:'Industry-leading noise cancellation with exceptional sound quality. 30-hour battery life and quick charge in just 3 minutes.', specs:[['Type','Over-Ear'],['ANC','Industry Leading'],['Battery','30 Hours'],['Connectivity','Bluetooth 5.2'],['Weight','250g']] },
  { id:4, name:'PS5 DualSense Controller', cat:'Gaming', price:6999, oldPrice:7999, emoji:'🎮', rating:4.7, reviews:876, badge:'New', desc:'Experience haptic feedback and adaptive triggers that bring games to life. Built-in microphone and create button for sharing moments.', specs:[['Compatibility','PS5'],['Battery','12 Hours'],['Connectivity','Bluetooth/USB-C'],['Features','Haptic Feedback'],['Weight','280g']] },
  { id:5, name:'iPad Pro 12.9" M2', cat:'Laptops & PCs', price:109999, oldPrice:119999, emoji:'📟', rating:4.9, reviews:445, badge:'New', desc:'The ultimate iPad with M2 chip, Liquid Retina XDR display, and Apple Pencil Pro support. Perfect for creative professionals.', specs:[['Chip','Apple M2'],['Display','12.9" Liquid Retina XDR'],['RAM','8GB'],['Storage','256GB'],['Camera','12MP Wide']] },
  { id:6, name:'OnePlus 12 5G', cat:'Smartphones', price:64999, oldPrice:69999, emoji:'📲', rating:4.7, reviews:334, badge:'Hot', desc:'Flagship killer with Snapdragon 8 Gen 3, 50W SUPERVOOC wireless charging, and a Hasselblad-tuned triple camera system.', specs:[['Processor','Snapdragon 8 Gen 3'],['RAM','16GB'],['Storage','256GB'],['Display','6.82" AMOLED 120Hz'],['Charging','80W SUPERVOOC']] },
  { id:7, name:'ASUS ROG Zephyrus G14', cat:'Laptops & PCs', price:124999, oldPrice:134999, emoji:'🖥️', rating:4.8, reviews:213, badge:'Sale', desc:'Ultra-compact gaming laptop with AMD Ryzen 9, RTX 4060, and a stunning 165Hz WQXGA display. AniMe Matrix LED lid is iconic.', specs:[['Processor','AMD Ryzen 9 7945HX'],['GPU','RTX 4060 8GB'],['RAM','16GB DDR5'],['Display','14" WQXGA 165Hz'],['Battery','10 Hours']] },
  { id:8, name:'JBL Flip 6 Speaker', cat:'Audio', price:12999, oldPrice:14999, emoji:'🔊', rating:4.6, reviews:782, badge:'Sale', desc:'Portable waterproof Bluetooth speaker with bold JBL Pro sound, powerful bass radiator, and 12-hour battery life. IP67 rated.', specs:[['Driver','20W'],['Battery','12 Hours'],['Water Rating','IP67'],['Connectivity','Bluetooth 5.1'],['Weight','530g']] },
  { id:9, name:'Logitech MX Master 3S', cat:'Laptops & PCs', price:9999, oldPrice:11999, emoji:'🖱️', rating:4.9, reviews:567, badge:'New', desc:'Advanced wireless mouse with ultra-fast MagSpeed scroll wheel, near-silent clicking, and multi-device control. Works on any surface.', specs:[['DPI','200–8000'],['Battery','70 Days'],['Connectivity','Bluetooth/USB'],['Buttons','7 Buttons'],['Weight','141g']] },
  { id:10, name:'Apple AirPods Pro 2', cat:'Audio', price:24999, oldPrice:27999, emoji:'🎵', rating:4.9, reviews:892, badge:'Hot', desc:'AirPods Pro with H2 chip, adaptive audio, personalized spatial audio, and up to 2x more active noise cancellation than before.', specs:[['Chip','Apple H2'],['ANC','2x Improved'],['Battery','6 Hours (30hr case)'],['Water Rating','IPX4'],['Connectivity','Bluetooth 5.3']] },
];

let cart = [];
let currentSlide = 0;
let sliderInterval;

// ─── NAVIGATION ───
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const map = {home:0,products:1,category:2,about:3,contact:4};
  if(map[page]!==undefined) document.querySelectorAll('.nav-links a')[map[page]]?.classList.add('active');
  window.scrollTo({top:0,behavior:'smooth'});
  if(page==='products') renderProductsPage();
  if(page==='cart') renderCart();
  if(page==='checkout') renderCheckout();
  if(page==='home') renderHome();
}

// ─── SLIDER ───
function initSlider() {
  const dots = document.getElementById('sliderDots');
  const count = 3;
  dots.innerHTML = '';
  for(let i=0;i<count;i++) {
    const d = document.createElement('button');
    d.className = 'dot' + (i===0?' active':'');
    d.onclick = () => goToSlide(i);
    dots.appendChild(d);
  }
  sliderInterval = setInterval(()=>moveSlider(1), 5000);
}

function goToSlide(n) {
  currentSlide = n;
  document.getElementById('mainSlider').style.transform = `translateX(-${n*100}%)`;
  document.querySelectorAll('.dot').forEach((d,i)=>d.classList.toggle('active',i===n));
}

function moveSlider(dir) {
  const count = 3;
  currentSlide = (currentSlide + dir + count) % count;
  goToSlide(currentSlide);
}

// ─── RENDER PRODUCTS ───
function makeProductCard(p) {
  return `<div class="product-card" onclick="viewProduct(${p.id})">
    <div class="product-img">
      <span>${p.emoji}</span>
      ${p.badge?`<span class="product-badge ${p.badge==='Sale'?'sale':''}">${p.badge}</span>`:''}
      <button class="product-wishlist" onclick="event.stopPropagation()"><i class="fas fa-heart"></i></button>
    </div>
    <div class="product-info">
      <div class="product-cat">${p.cat}</div>
      <div class="product-title">${p.name}</div>
      <div class="product-stars">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))}<span>(${p.reviews})</span></div>
      <div class="product-footer">
        <div>
          <div class="product-price">₹${p.price.toLocaleString('en-IN')}</div>
          <div class="product-price-old">₹${p.oldPrice.toLocaleString('en-IN')}</div>
        </div>
        <button class="btn-cart" onclick="event.stopPropagation();addToCart(${p.id})"><i class="fas fa-cart-plus"></i> Add</button>
      </div>
    </div>
  </div>`;
}

function renderHome() {
  const g = document.getElementById('homeProductGrid');
  if(g) g.innerHTML = products.slice(0,8).map(makeProductCard).join('');
}

function renderProductsPage() {
  const g = document.getElementById('productsGrid');
  if(g) { g.innerHTML = products.map(makeProductCard).join(''); document.getElementById('productCount').textContent = products.length; }
}

// ─── PRODUCT VIEW ───
function viewProduct(id) {
  const p = products.find(x=>x.id===id);
  if(!p) return;
  document.getElementById('pvTitle').textContent = p.name;
  document.getElementById('pvBreadTitle').textContent = p.name.slice(0,20)+'...';
  document.getElementById('pvCat').textContent = p.cat;
  document.getElementById('pvName').textContent = p.name;
  document.getElementById('pvStars').textContent = '★'.repeat(Math.floor(p.rating))+'☆'.repeat(5-Math.floor(p.rating));
  document.getElementById('pvRating').textContent = `${p.rating} (${p.reviews} reviews)`;
  document.getElementById('pvPrice').textContent = `₹${p.price.toLocaleString('en-IN')}`;
  document.getElementById('pvOldPrice').textContent = `₹${p.oldPrice.toLocaleString('en-IN')}`;
  const save = Math.round((1 - p.price/p.oldPrice)*100);
  document.getElementById('pvSave').textContent = `Save ${save}%`;
  document.getElementById('pvDesc').textContent = p.desc;
  document.getElementById('pvMainImg').innerHTML = `<span style="font-size:10rem">${p.emoji}</span>`;
  document.getElementById('pvQty').value = 1;
  const specs = document.getElementById('pvSpecs');
  specs.innerHTML = p.specs.map(s=>`<div class="spec-row"><span>${s[0]}</span><span>${s[1]}</span></div>`).join('');
  document.getElementById('pvAddToCart').onclick = () => { addToCart(id, parseInt(document.getElementById('pvQty').value)); };
  const related = products.filter(x=>x.cat===p.cat&&x.id!==id).slice(0,4);
  document.getElementById('relatedProducts').innerHTML = related.map(makeProductCard).join('');
  showPage('productview');
}

function selectThumb(el, emoji) {
  document.querySelectorAll('.thumb').forEach(t=>t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('pvMainImg').innerHTML = `<span style="font-size:10rem">${emoji}</span>`;
}

function changeQty(dir) {
  const inp = document.getElementById('pvQty');
  inp.value = Math.max(1, Math.min(99, parseInt(inp.value||1)+dir));
}

// ─── CART ───
function addToCart(id, qty=1) {
  const p = products.find(x=>x.id===id);
  if(!p) return;
  const existing = cart.find(x=>x.id===id);
  if(existing) existing.qty += qty;
  else cart.push({...p, qty});
  updateCartBadge();
  showToast(`${p.name.slice(0,20)}... added to cart!`);
}

function updateCartBadge() {
  const total = cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById('cartBadge').textContent = total;
}

function renderCart() {
  const items = document.getElementById('cartItems');
  const empty = document.getElementById('emptyCart');
  if(!cart.length) { items.innerHTML=''; empty.style.display='block'; updateCartTotals(); return; }
  empty.style.display='none';
  items.innerHTML = cart.map(item=>`
    <div class="cart-row">
      <div class="cart-product">
        <div class="cart-product-img">${item.emoji}</div>
        <div><div class="cart-product-title">${item.name}</div><div class="cart-product-cat">${item.cat}</div></div>
      </div>
      <div class="cart-price">₹${item.price.toLocaleString('en-IN')}</div>
      <div class="cart-qty-control">
        <button class="cart-qty-btn" onclick="updateQty(${item.id},-1)">−</button>
        <span class="cart-qty-val">${item.qty}</span>
        <button class="cart-qty-btn" onclick="updateQty(${item.id},1)">+</button>
      </div>
      <div class="cart-price" style="color:var(--green-dark)">₹${(item.price*item.qty).toLocaleString('en-IN')}</div>
      <button class="cart-remove" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
    </div>`).join('');
  updateCartTotals();
}

function updateQty(id, dir) {
  const item = cart.find(x=>x.id===id);
  if(!item) return;
  item.qty = Math.max(1, item.qty+dir);
  updateCartBadge();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(x=>x.id!==id);
  updateCartBadge();
  renderCart();
}

function updateCartTotals() {
  const sub = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const tax = Math.round(sub*0.18);
  const total = sub+tax;
  document.getElementById('cartSubtotal').textContent = `₹${sub.toLocaleString('en-IN')}`;
  document.getElementById('cartTax').textContent = `₹${tax.toLocaleString('en-IN')}`;
  document.getElementById('cartTotal').textContent = `₹${total.toLocaleString('en-IN')}`;
}

// ─── CHECKOUT ───
function renderCheckout() {
  const items = document.getElementById('checkoutItems');
  items.innerHTML = cart.map(i=>`
    <div class="order-item">
      <div class="order-item-img">${i.emoji}</div>
      <div class="order-item-info"><p>${i.name}</p><span>Qty: ${i.qty}</span></div>
      <div class="order-item-price">₹${(i.price*i.qty).toLocaleString('en-IN')}</div>
    </div>`).join('') || '<p style="color:var(--gray-400);text-align:center;padding:20px">No items in cart.</p>';
  const sub = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const tax = Math.round(sub*0.18);
  document.getElementById('coSubtotal').textContent = `₹${sub.toLocaleString('en-IN')}`;
  document.getElementById('coTax').textContent = `₹${tax.toLocaleString('en-IN')}`;
  document.getElementById('coTotal').textContent = `₹${(sub+tax).toLocaleString('en-IN')}`;
}

function selectPayment(el) {
  document.querySelectorAll('.payment-opt').forEach(o=>o.classList.remove('active'));
  el.classList.add('active');
}

function placeOrder() {
  const fields = ['chkFirst','chkLast','chkEmail','chkPhone','chkAddr','chkCity','chkPin'];
  let valid = true;
  fields.forEach(f => { const el = document.getElementById(f); if(!el.value.trim()){el.style.borderColor='#ef4444';valid=false;} else el.style.borderColor=''; });
  if(!valid) { showToast('Please fill all required fields!'); return; }
  const orderNo = '#NX-' + Math.floor(100000+Math.random()*900000);
  const sub = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const total = sub + Math.round(sub*0.18);
  const activePayment = document.querySelector('.payment-opt.active')?.textContent?.trim() || 'Net Banking';
  document.getElementById('ocOrderNo').textContent = orderNo;
  document.getElementById('ocTotal').textContent = `₹${total.toLocaleString('en-IN')}`;
  document.getElementById('ocPayment').textContent = activePayment;
  const d = new Date(); d.setDate(d.getDate()+5);
  document.getElementById('ocDelivery').textContent = d.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'});
  cart = []; updateCartBadge();
  showPage('orderconfirm');
}

// ─── CONTACT FORM ───
function submitContact() {
  let valid = true;
  const checks = [
    ['ctName', 'ctNameErr', v => v.trim().length >= 2],
    ['ctEmail', 'ctEmailErr', v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)],
    ['ctSubject', 'ctSubjectErr', v => v.trim().length >= 3],
    ['ctMessage', 'ctMessageErr', v => v.trim().length >= 20],
  ];
  checks.forEach(([id, errId, test]) => {
    const el = document.getElementById(id);
    const err = document.getElementById(errId);
    if(!test(el.value)) {
      el.classList.add('input-error'); err.style.display='block'; valid=false;
    } else { el.classList.remove('input-error'); err.style.display='none'; }
  });
  if(!valid) return;
  ['ctName','ctEmail','ctSubject','ctPhone','ctMessage'].forEach(id => document.getElementById(id).value='');
  const toast = document.getElementById('successToast');
  document.getElementById('successToastMsg').textContent = 'Message sent! We\'ll respond within 24 hours.';
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'), 4000);
}

// ─── SEARCH ───
function doSearch() {
  const q = (document.getElementById('searchInput')?.value || document.getElementById('navSearch')?.value || '').toLowerCase().trim();
  const resultsGrid = document.getElementById('searchResultsGrid');
  const noRes = document.getElementById('noResults');
  const info = document.getElementById('searchResultsInfo');
  document.getElementById('searchInput').value = q;
  if(!q) { resultsGrid.innerHTML=''; noRes.style.display='none'; info.style.display='none'; showPage('search'); return; }
  const results = products.filter(p=>p.name.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q));
  info.style.display='block';
  info.innerHTML = `<span>Found <strong>${results.length}</strong> result${results.length!==1?'s':''} for "<strong>${q}</strong>"</span>`;
  if(!results.length) { noRes.style.display='block'; resultsGrid.innerHTML=''; } else { noRes.style.display='none'; resultsGrid.innerHTML=results.map(makeProductCard).join(''); }
  showPage('search');
}

// ─── FILTERS ───
function filterProducts() {
  const price = parseInt(document.getElementById('priceRange').value);
  const filtered = products.filter(p=>p.price<=price);
  const g = document.getElementById('productsGrid');
  g.innerHTML = filtered.map(makeProductCard).join('');
  document.getElementById('productCount').textContent = filtered.length;
  showToast(`Showing ${filtered.length} products`);
}

function sortProducts(val) {
  let sorted = [...products];
  if(val==='price-low') sorted.sort((a,b)=>a.price-b.price);
  else if(val==='price-high') sorted.sort((a,b)=>b.price-a.price);
  else if(val==='rating') sorted.sort((a,b)=>b.rating-a.rating);
  else if(val==='newest') sorted.reverse();
  document.getElementById('productsGrid').innerHTML = sorted.map(makeProductCard).join('');
}

function updatePriceLabel(v) {
  document.getElementById('priceLabel').textContent = '₹'+parseInt(v).toLocaleString('en-IN');
}

// ─── TOAST ───
function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 3000);
}

// ─── SCROLL TO TOP ───
window.addEventListener('scroll', () => {
  document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 300);
});

// ─── INIT ───
initSlider();
renderHome();
renderProductsPage();
