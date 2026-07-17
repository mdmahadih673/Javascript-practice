let price = 475;
let quantity = 6;
let discount = 5; //parent

let totalPrice = price*quantity;
let discountAmount = (totalPrice*discount)/100;
let finalPrice = totalPrice-discountAmount;

console.log("Total Price:", totalPrice);
console.log("Discount Amount:", discountAmount);
console.log("Final Price:", finalPrice);