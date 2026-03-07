
const menu = [
{
id:1,
title:"Pancake Stack",
category:"Breakfast",
price:8,
img:"https://placehold.co/600x400",
desc:"Fluffy pancakes served with maple syrup and butter."
},
{
id:2,
title:"Egg & Toast",
category:"Breakfast",
price:6,
img:"https://placehold.co/600x400",
desc:"Classic scrambled eggs with toasted bread."
},
{
id:3,
title:"Grilled Chicken",
category:"Lunch",
price:14,
img:"https://placehold.co/600x400",
desc:"Juicy grilled chicken served with vegetables."
},
{
id:4,
title:"Beef Burger",
category:"Lunch",
price:12,
img:"https://placehold.co/600x400",
desc:"Beef burger with lettuce, tomato and cheese."
},
{
id:5,
title:"Vanilla Shake",
category:"Shakes",
price:5,
img:"https://placehold.co/600x400",
desc:"Creamy vanilla milkshake topped with whipped cream."
},
{
id:6,
title:"Chocolate Shake",
category:"Shakes",
price:5,
img:"https://placehold.co/600x400",
desc:"Rich chocolate milkshake with chocolate drizzle."
},
{
id:7,
title:"Caesar Salad",
category:"Lunch",
price:9,
img:"https://placehold.co/600x400",
desc:"Fresh romaine lettuce with parmesan and croutons."
},
{
id:8,
title:"Fruit Bowl",
category:"Breakfast",
price:7,
img:"https://placehold.co/600x400",
desc:"Mixed seasonal fruits served chilled."
}
];

const menuGrid = document.getElementById("menu-grid");
const buttonsContainer = document.getElementById("buttons");
const totalItemsEl = document.getElementById("total-items");
const avgPriceEl = document.getElementById("avg-price");

function displayMenuItems(menuItems){

const menuHTML = menuItems.map(item => {

return `
<div class="menu-item">
<img src="${item.img}" alt="${item.title}">
<div class="menu-info">
<div class="menu-header">
<span>${item.title}</span>
<span>$${item.price}</span>
</div>
<p class="menu-desc">${item.desc}</p>
</div>
</div>
`;

}).join("");

menuGrid.innerHTML = menuHTML;

updateInsights(menuItems);

}

function displayButtons(){

const categories = ["All", ...new Set(menu.map(item => item.category))];

const btnHTML = categories.map(category => {

return `<button class="filter-btn" data-id="${category}">
${category}
</button>`;

}).join("");

buttonsContainer.innerHTML = btnHTML;

const filterBtns = document.querySelectorAll(".filter-btn");

filterBtns.forEach(btn => {

btn.addEventListener("click", (e)=>{

const category = e.target.dataset.id;

if(category === "All"){
displayMenuItems(menu);
}
else{
const filteredMenu = menu.filter(item => item.category === category);

displayMenuItems(filteredMenu);

}

});

});

}

function updateInsights(menuItems){
const totalItems = menuItems.length;

const totalPrice = menuItems.reduce((acc, item) => {

return acc + item.price;

},0);

const avgPrice = (menuItems.length > 0)
? (totalPrice / menuItems.length).toFixed(2)
: 0;

totalItemsEl.textContent = `Total Items Displayed: ${totalItems}`;
avgPriceEl.textContent = `Average Price: $${avgPrice}`;

}

displayMenuItems(menu);
displayButtons();

