const PRODUCTS = [
  {id:1,title:'Wireless Bluetooth Headphones',price:2499,category:'Electronics',img:'https://via.placeholder.com/300x200?text=Headphones'},
  {id:2,title:'Smartphone 6.5" Display',price:49999,category:'Electronics',img:'https://via.placeholder.com/300x200?text=Smartphone'},
  {id:3,title:'Non-stick Frying Pan 12"',price:1999,category:'Home',img:'https://via.placeholder.com/300x200?text=Frying+Pan'},
  {id:4,title:'Bestselling Fiction Book',price:699,category:'Books',img:'https://via.placeholder.com/300x200?text=Book'},
  {id:5,title:'Men\'s Casual Shirt',price:1299,category:'Fashion',img:'https://via.placeholder.com/300x200?text=Shirt'},
  {id:6,title:'Kids Building Blocks Toy',price:899,category:'Toys',img:'https://via.placeholder.com/300x200?text=Blocks'}
];

const productsEl = document.getElementById('products');
const shownCountEl = document.getElementById('shownCount');
const cartCountEl = document.getElementById('cartCount');
let cartCount = 0;

function render(list){
  productsEl.innerHTML = '';
  list.forEach(p=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <div class="title">${p.title}</div>
      <div class="price">PKR ${p.price.toLocaleString()}</div>
      <div style="font-size:13px;color:#666;margin-bottom:8px">Category: ${p.category}</div>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productsEl.appendChild(card);
  });
  shownCountEl.textContent = list.length;
}

function addToCart(id){
  cartCount += 1;
  cartCountEl.textContent = cartCount;
  const btn = event.currentTarget;
  btn.textContent = 'Added ✓';
  btn.disabled = true;
  setTimeout(()=>{btn.textContent='Add to Cart';btn.disabled=false;},1200);
}

function search(q){
  const qq = q.trim().toLowerCase();
  if(!qq) return PRODUCTS.slice();
  return PRODUCTS.filter(p=> p.title.toLowerCase().includes(qq) || p.category.toLowerCase().includes(qq));
}

document.getElementById('searchBtn').addEventListener('click', ()=>{
  const q = document.getElementById('searchInput').value;
  render(search(q));
});

document.getElementById('searchInput').addEventListener('keydown', (e)=>{
  if(e.key==='Enter') document.getElementById('searchBtn').click();
});

function filterCategory(cat){
  if(cat==='All') render(PRODUCTS);
  else render(PRODUCTS.filter(p=>p.category.toLowerCase() === cat.toLowerCase()));
}

render(PRODUCTS);
