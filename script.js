const menuItems = [
{name:"LASAL CHEESE", price:"$18.00", img:"images/food1.png"},
{name:"JUMBO CRAB SHRIMP", price:"$24.00", img:"images/food2.png"},
{name:"KOKTAIL JUICE", price:"$12.00", img:"images/food3.png"},
{name:"CAPO STEAK", price:"$60.00", img:"images/food4.png"},
{name:"ORGANIC FRUIT SALAD", price:"$8.00", img:"images/food5.png"},
{name:"CHEESE PIZZA", price:"$18.00", img:"images/food6.png"},
{name:"KOFTA MEAT", price:"$40.00", img:"images/food7.jpeg"},
{name:"SPANISH PIES", price:"$14.00", img:"images/food8.jpeg"},
{name:"CHEESE TOST", price:"$6.00", img:"images/food9.jpeg"},
{name:"FRUIT SALAD", price:"$14.00", img:"images/food10.jpeg"},
{name:"CHICKEN SHAWARMA", price:"$20.00", img:"images/food11.jpeg"},
{name:"MEGA CHEESE PIZZA", price:"$30.00", img:"images/food12.jpeg"}
];

let left = document.getElementById("menu-left");
let right = document.getElementById("menu-right");

menuItems.forEach((item,i)=>{
let html = `
<div class="menu-item">
<img src="${item.img}">
<div>
<h3>${item.name} <span>${item.price}</span></h3>
</div>
</div>
`;

if(i<6){
left.innerHTML += html;
}else{
right.innerHTML += html;
}
});