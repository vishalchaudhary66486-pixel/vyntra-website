

let saved = localStorage.getItem("products");

let products = saved ? JSON.parse(saved) : [
 {id:1,name:"Product 1",price:500,image:"https://picsum.photos/200"},
 {id:2,name:"Product 2",price:800,image:"https://picsum.photos/201"}
];

function loadProducts(){
 document.getElementById("products").innerHTML = "";
}
function addCart(id){
 let p = products.find(x => x.id == id);
 cart.push(p);

 document.getElementById("cart-count").innerText = cart.length;
 alert("Added to cart");
}

function deleteProduct(id){
 products = products.filter(p => p.id != id);

 localStorage.setItem("products", JSON.stringify(products));
 loadProducts();
}



let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){
 let total = 0;
 cart.forEach(p => total += (p.qty || 1));
 document.getElementById("cart-count").innerText = total;
}

window.onload = function(){
 loadProducts();
 updateCartCount();
}

window.addEventListener("load", function(){

let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(()=>{
 slides.forEach(s=>s.classList.remove("active"));
 index = (index + 1) % slides.length;
 slides[index].classList.add("active");
},3000);

});



function showAllProducts(){
    // yaha tum apna products reload ya filter logic likh sakte ho
    loadProducts(); // agar tumhara function already hai
}

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");

menuBtn.onclick = () => {
  nav.classList.toggle("active");
};


    