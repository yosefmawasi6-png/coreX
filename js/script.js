// Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Example Products
const products = [
    {name:"RGB Gaming Keyboard", price:79, category:"keyboards", img:"images/keyboard.png"},
    {name:"Mechanical Keyboard", price:99, category:"keyboards", img:"images/keyboard2.png"},
    {name:"Gaming Mouse", price:49, category:"mice", img:"images/mouse.png"},
    {name:"Wireless Mouse", price:59, category:"mice", img:"images/mouse2.png"},
    {name:"Large Mouse Pad", price:19, category:"mousepads", img:"images/mousepad.png"},
    {name:"RGB Strip", price:29, category:"rgb", img:"images/rgb.png"},
    {name:"Monitor Stand", price:39, category:"stands", img:"images/stand.png"},
    {name:"Gaming Figure", price:25, category:"figures", img:"images/figure.png"},
    {name:"USB Mic", price:45, category:"mics", img:"images/mic.png"}
];

// Add to Cart
function addToCart(name, price) {
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name+" added to cart!");
}

// Display Products
const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get("cat");

const productGrid = document.getElementById("product-grid");
const categoryTitle = document.getElementById("category-title");

let filteredProducts = products;
if(category) {
    filteredProducts = products.filter(p => p.category === category);
    categoryTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1);
}

filteredProducts.forEach(item=>{
    const div = document.createElement("div");
    div.className="product-card";
    div.innerHTML = `<img src="${item.img}" alt="${item.name}"><h3>${item.name}</h3><p>$${item.price}</p><button onclick="addToCart('${item.name}',${item.price})">Add to Cart</button>`;
    productGrid.appendChild(div);
});
