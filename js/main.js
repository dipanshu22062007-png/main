const products = {
  cow:{name:"Farm Fresh Cow Milk",price:65,unit:"litre"},
  buffalo:{name:"Buffalo Milk",price:75,unit:"litre"},
  ghee:{name:"Desi Ghee",price:550,unit:"500g"},
  paneer:{name:"Fresh Paneer",price:110,unit:"200g"}
};
const CART_KEY="tdw_demo_cart";
function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY))||{}}catch(e){return {}}}
function saveCart(cart){localStorage.setItem(CART_KEY,JSON.stringify(cart));updateCount()}
function updateCount(){const cart=getCart();const count=Object.values(cart).reduce((a,b)=>a+b,0);document.querySelectorAll(".cart-count").forEach(el=>el.textContent=count)}
function showToast(message){const toast=document.getElementById("toast");if(!toast)return;toast.textContent=message;toast.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>toast.classList.remove("show"),1800)}
function addToCart(id){if(!products[id])return;const cart=getCart();cart[id]=(cart[id]||0)+1;saveCart(cart);showToast(products[id].name+" added to your bag")}
document.querySelectorAll("[data-id]").forEach(btn=>btn.addEventListener("click",()=>addToCart(btn.dataset.id)));
document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");const filter=btn.dataset.filter;document.querySelectorAll(".product-card").forEach(card=>card.hidden=!(filter==="all"||card.dataset.category===filter))}));
const menu=document.querySelector(".menu-toggle");if(menu)menu.addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
updateCount();
