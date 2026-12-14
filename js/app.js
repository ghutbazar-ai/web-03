const photo=(id,w=800)=>'https://images.unsplash.com/'+id+'?auto=format&fit=crop&w='+w+'&q=82';
const categories=['Luxury Dresses','Evening Wear','Designer Tops','Premium Sarees','Co-ord Sets',"Women's Blazers",'Skirts','Handbags','Heels','Accessories'];
const catPhotos=['photo-1566174053879-31528523f8ae','photo-1566479179817-c0d8a8b7a27e','photo-1551163943-3f6a855d1153','photo-1610030469983-98e550d6193c','photo-1485230895905-ec40ba36b9bc','photo-1591047139829-d91aecb6caea','photo-1583496661160-fb5886a0aaaa','photo-1584917865442-de89df76afd3','photo-1543163521-1bf539c55dd2','photo-1535632066927-ab7c9ab60908'];
const data=[
['The Solene Dress','Luxury Dresses',8900,'Ivory','New','photo-1566174053879-31528523f8ae'],
['Afterglow Slip Dress','Evening Wear',12500,'Black','Bestseller','photo-1566479179817-c0d8a8b7a27e'],
['Sunday Linen Set','Co-ord Sets',7600,'Olive','New','photo-1485230895905-ec40ba36b9bc'],
['The Amara Saree','Premium Sarees',18500,'Blush','Limited','photo-1610030469983-98e550d6193c'],
['Lila Silk Blouse','Designer Tops',5900,'Ivory','Bestseller','photo-1551163943-3f6a855d1153'],
['The Margot Blazer',"Women's Blazers",11200,'Olive','New','photo-1591047139829-d91aecb6caea'],
['Amelie Pleated Skirt','Skirts',6800,'Blush','New','photo-1583496661160-fb5886a0aaaa'],
['The Mira Shoulder Bag','Handbags',9200,'Black','Bestseller','photo-1584917865442-de89df76afd3'],
['Sunday Heels','Heels',7400,'Blush','New','photo-1543163521-1bf539c55dd2'],
['Golden Hour Earrings','Accessories',3200,'Gold','Limited','photo-1535632066927-ab7c9ab60908'],
['The Celeste Gown','Evening Wear',24900,'Blue','Limited','photo-1539109136881-3be0616acf4b'],
['Atelier Wrap Dress','Luxury Dresses',13800,'Olive','Bestseller','photo-1515886657613-9f3515b0c78f'],
['The Hana Top','Designer Tops',4800,'Black','New','photo-1529139574466-a303027c1d8b'],
['Sundown Co-ord','Co-ord Sets',9400,'Blush','Bestseller','photo-1525507119028-ed4c629a60a3'],
['The Nura Saree','Premium Sarees',22000,'Ivory','New','photo-1583391733956-6c78276477e3'],
['Belle Mini Bag','Handbags',6800,'Blush','New','photo-1553062407-98eeb64c6a62'],
['The Camille Dress','Luxury Dresses',10500,'Blue','Bestseller','photo-1524504388940-b1c1722653e1'],
['The Edith Blazer',"Women's Blazers",12900,'Black','Limited','photo-1550614000-4895a10e1bfd'],
['Muse Kitten Heels','Heels',8300,'Black','Bestseller','photo-1515347619252-60a4bf4fff4f'],
['Petal Pearl Cuff','Accessories',3900,'Ivory','New','photo-1611652022419-a9419f74343d'],
['The Willa Skirt','Skirts',6200,'Olive','New','photo-1594633312681-425c7b97ccd1'],
['Moonlight Gown','Evening Wear',19500,'Black','Bestseller','photo-1534528741775-53994a69daeb'],
['Cassis Linen Top','Designer Tops',5200,'Blush','New','photo-1539109136881-3be0616acf4b'],
['Rumi Silk Saree','Premium Sarees',27500,'Blue','Limited','photo-1609357605129-26f69add5d6e'],
['The Noa Set','Co-ord Sets',8800,'Ivory','Bestseller','photo-1529139574466-a303027c1d8b'],
['Isla Evening Bag','Handbags',7900,'Gold','Limited','photo-1566150905458-1bf1fc113f0d'],
['Sculpted Bow Heels','Heels',9900,'Ivory','New','photo-1539109136881-3be0616acf4b'],
['The Margot Midi','Luxury Dresses',9700,'Olive','Bestseller','photo-1525507119028-ed4c629a60a3'],
['Dawn Gold Hoops','Accessories',2900,'Gold','New','photo-1617038220319-276d3cfab638'],
['Studio Linen Blazer',"Women's Blazers",14500,'Ivory','New','photo-1551488831-00ddcb6c6bd3'],
['The Rosewater Skirt','Skirts',7100,'Blush','Limited','photo-1583496661160-fb5886a0aaaa'],
['Ayla Occasion Set','Co-ord Sets',15800,'Blue','Bestseller','photo-1529139574466-a303027c1d8b'],
['The Dalia Gown','Evening Wear',32000,'Olive','Limited','photo-1539109136881-3be0616acf4b'],
['Solstice Clutch','Handbags',6500,'Ivory','New','photo-1584917865442-de89df76afd3'],
['Modern Heirloom Pin','Accessories',4500,'Gold','Bestseller','photo-1535632066927-ab7c9ab60908'],
['The Ines Shirt','Designer Tops',6400,'Blue','Limited','photo-1485230895905-ec40ba36b9bc']];
const products=data.map((d,i)=>({id:i+1,name:d[0],category:d[1],price:d[2],color:d[3],badge:d[4],image:photo(d[5]),sizes:['XS','S','M','L','XL'][i%5]}));
let cart=JSON.parse(localStorage.getItem('bella-cart')||'[]'),wishes=JSON.parse(localStorage.getItem('bella-wishes')||'[]'),activeCategory='',visible=12,lang='en';
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s), money=n=>'৳'+Number(n).toLocaleString('en-BD');
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2200)}
function persist(){localStorage.setItem('bella-cart',JSON.stringify(cart));localStorage.setItem('bella-wishes',JSON.stringify(wishes));renderCart();renderWishes()}
function renderCategories(){$('#categoryTrack').innerHTML=categories.map((c,i)=>'<div class="category-card" data-cat="'+c+'"><img loading="lazy" src="'+photo(catPhotos[i])+'" alt="'+c+'"><span>'+c+' ↗</span></div>').join('');$('#categoryFilter').innerHTML='<option value="">All categories</option>'+categories.map(c=>'<option>'+c+'</option>').join('')}
function filtered(){let list=products.filter(p=>!activeCategory||p.category===activeCategory);const c=$('#categoryFilter').value;if(c)list=list.filter(p=>p.category===c);const color=$('#colorFilter').value;if(color)list=list.filter(p=>p.color===color);const pr=$('#priceFilter').value;if(pr==='1')list=list.filter(p=>p.price<5000);if(pr==='2')list=list.filter(p=>p.price>=5000&&p.price<=10000);if(pr==='3')list=list.filter(p=>p.price>10000);const term=$('#searchInput')?.value?.toLowerCase();if(term)list=list.filter(p=>(p.name+p.category+p.color).toLowerCase().includes(term));const s=$('#sortSelect').value;if(s==='low')list.sort((a,b)=>a.price-b.price);if(s==='high')list.sort((a,b)=>b.price-a.price);if(s==='newest')list.sort((a,b)=>b.id-a.id);return list}
function renderProducts(){const list=filtered();$('#resultCount').textContent=list.length+' PIECES';$('#filterActive').textContent=activeCategory?' · '+activeCategory:'';const show=list.slice(0,visible);$('#productGrid').innerHTML=show.length?show.map(p=>'<article class="product-card" data-id="'+p.id+'"><div class="product-image"><img loading="lazy" src="'+p.image+'" alt="'+p.name+'"><span class="product-badge">'+p.badge.toUpperCase()+'</span><button class="heart-btn '+(wishes.includes(p.id)?'active':'')+'" data-wish="'+p.id+'" aria-label="Add to wishlist">'+(wishes.includes(p.id)?'♥':'♡')+'</button><button class="quick-add" data-add="'+p.id+'">QUICK ADD &nbsp; +</button></div><div class="product-meta"><small>'+p.category.toUpperCase()+'</small><h3>'+p.name+'</h3><p>'+money(p.price)+'</p></div></article>').join():'<div class="empty-state">No pieces found. Try another filter.</div>';$('#loadMore').style.display=show.length<list.length?'flex':'none'}
function openDrawer(id){$('#overlay').classList.add('show');$(id).classList.add('open')}
function closeAll(){$('#overlay').classList.remove('show');$$('.drawer,.modal').forEach(e=>e.classList.remove('open'))}
function renderCart(){let count=cart.reduce((n,x)=>n+x.qty,0);$('#cartCount').textContent=count;$('#drawerCount').textContent=count+' ITEMS';$('#cartItems').innerHTML=cart.length?cart.map(x=>{let p=products.find(p=>p.id===x.id);return '<div class="cart-row"><img src="'+p.image+'"><div><small>'+p.category.toUpperCase()+'</small><h4>'+p.name+'</h4><strong>'+money(p.price)+'</strong><div class="qty-controls"><button data-qty="'+p.id+'" data-delta="-1">−</button>'+x.qty+'<button data-qty="'+p.id+'" data-delta="1">+</button></div></div><button class="remove-item" data-remove="'+p.id+'">REMOVE</button></div>'}).join():'<div class="empty-state">Your bag is waiting for something lovely.</div>';let total=cart.reduce((n,x)=>n+products.find(p=>p.id===x.id).price*x.qty,0);$('#subtotal').textContent=money(total);$('#checkoutTotal').textContent=money(total)}
function renderWishes(){const items=products.filter(p=>wishes.includes(p.id));$('#wishCount').textContent=items.length;$('#wishDrawerCount').textContent=items.length+' ITEMS';$('#wishItems').innerHTML=items.length?items.map(p=>'<div class="cart-row"><img src="'+p.image+'"><div><small>'+p.category.toUpperCase()+'</small><h4>'+p.name+'</h4><strong>'+money(p.price)+'</strong><button class="remove-item" data-wish="'+p.id+'">REMOVE FROM WISHLIST</button><button class="remove-item" data-add="'+p.id+'">ADD TO BAG +</button></div></div>').join():'<div class="empty-state">Keep the pieces you love close.</div>'}
function addToCart(id,size){let old=cart.find(x=>x.id===id);old?old.qty++:cart.push({id,qty:1,size:size||'M'});persist();toast('Added to your bag');}
function toggleWish(id){wishes.includes(id)?wishes=wishes.filter(x=>x!==id):wishes.push(id);persist();renderProducts()}
function details(id){let p=products.find(x=>x.id===id);$('#productDetail').innerHTML='<div class="detail-grid"><img src="'+p.image+'" alt="'+p.name+'"><div class="detail-copy"><span class="eyebrow">'+p.category.toUpperCase()+'</span><h2>'+p.name+'</h2><div class="detail-price">'+money(p.price)+'</div><p>Thoughtfully made in a beautiful, soft-touch fabric. An effortless addition to your forever wardrobe, designed with considered details and a flattering finish.</p><p>Colour: '+p.color+' &nbsp; · &nbsp; Composition: 100% considered materials</p><label>SELECT A SIZE</label><select id="sizeChoice">'+['XS','S','M','L','XL'].map(s=>'<option>'+s+'</option>').join('')+'</select><button class="button button-dark full" id="detailAdd">ADD TO BAG — '+money(p.price)+'</button><button class="continue" id="detailWish">♡ SAVE TO WISHLIST</button></div></div>';$('#productModal').classList.add('open');$('#overlay').classList.add('show');$('#detailAdd').onclick=()=>{addToCart(id,$('#sizeChoice').value);closeAll();openDrawer('#cartDrawer')};$('#detailWish').onclick=()=>{toggleWish(id);toast('Saved to your wishlist')}}
renderCategories();renderProducts();renderCart();renderWishes();
$('#categoryTrack').addEventListener('click',e=>{let c=e.target.closest('.category-card');if(c){activeCategory=c.dataset.cat;$('#categoryFilter').value=activeCategory;visible=12;renderProducts();$('#all').scrollIntoView({behavior:'smooth'})}});
$('#productGrid').addEventListener('click',e=>{let w=e.target.closest('[data-wish]'),a=e.target.closest('[data-add]'),card=e.target.closest('.product-card');if(w){e.stopPropagation();toggleWish(+w.dataset.wish)}else if(a){e.stopPropagation();addToCart(+a.dataset.add)}else if(card)details(+card.dataset.id)});
document.addEventListener('click',e=>{let a=e.target.closest('[data-add]');if(a&&!e.target.closest('#productGrid'))addToCart(+a.dataset.add);let w=e.target.closest('[data-wish]');if(w&&!e.target.closest('#productGrid')){toggleWish(+w.dataset.wish);renderWishes()}let q=e.target.closest('[data-qty]');if(q){let x=cart.find(i=>i.id===+q.dataset.qty);x.qty+=+q.dataset.delta;if(x.qty<1)cart=cart.filter(i=>i!==x);persist()}let r=e.target.closest('[data-remove]');if(r){cart=cart.filter(x=>x.id!==+r.dataset.remove);persist()}if(e.target.closest('[data-close]'))closeAll()});
$('#cartOpen').onclick=()=>openDrawer('#cartDrawer');$('#wishlistTop').onclick=()=>openDrawer('#wishDrawer');$('#overlay').onclick=closeAll;$('#filterToggle').onclick=()=>$('#filterPanel').classList.toggle('open');$('#applyFilters').onclick=()=>{activeCategory='';visible=12;renderProducts()};$('#clearFilters').onclick=()=>{activeCategory='';$('#categoryFilter').value='';$('#priceFilter').value='';$('#colorFilter').value='';$('#sortSelect').value='featured';renderProducts()};$('#sortSelect').onchange=renderProducts;$('#loadMore').onclick=()=>{visible+=8;renderProducts()};$('#catPrev').onclick=()=>$('#categoryTrack').scrollBy({left:-400,behavior:'smooth'});$('#catNext').onclick=()=>$('#categoryTrack').scrollBy({left:400,behavior:'smooth'});$('#checkoutOpen').onclick=()=>{$('#cartDrawer').classList.remove('open');$('#checkoutModal').classList.add('open')};
$('#checkoutForm').onsubmit=e=>{e.preventDefault();cart=[];persist();closeAll();toast('Thank you — your order is on its way!');e.target.reset()};$('#newsletterForm').onsubmit=e=>{e.preventDefault();toast('You’re on the list. Look out for a little note from us!');e.target.reset()};
$('.search-open').onclick=()=>{let old=$('#searchInput');if(old){old.focus();return}let box=document.createElement('div');box.className='search-bar';box.innerHTML='<input id="searchInput" placeholder="Search your next favourite..." aria-label="Search products"><button id="searchClose">×</button>';document.querySelector('.header').after(box);$('#searchInput').focus();$('#searchInput').oninput=renderProducts;$('#searchClose').onclick=()=>{box.remove();renderProducts()}};
$('#menuToggle').onclick=()=>$('.main-nav').classList.toggle('open');
$('#langToggle').onclick=()=>{lang=lang==='en'?'bn':'en';document.documentElement.lang=lang==='bn'?'bn':'en';$('#langToggle').textContent=lang==='en'?'বাংলা':'English';$$('[data-en]').forEach(e=>{e.innerHTML=e.dataset[lang]})};

