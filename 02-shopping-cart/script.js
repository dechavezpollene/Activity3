// Starter data
const cart = [
  { name: "Pen", price: 20, quantity: 3 },
  { name: "Notebook", price: 50, quantity: 2 },
  { name: "Pencil", price: 10, quantity: 5 }
];
// Start coding here...

// 1. Total price for each item
const totals = cart.map(item => `${item.name}: ₱${item.price * item.quantity}`);
document.getElementById("totalItems").innerHTML = totals.join("<br>");

// 2. Item descriptions
const descriptions = cart.map(item => `${item.name} - ₱${item.price}`);
document.getElementById("itemDescrip").innerHTML = descriptions.join("<br>");

// 3. Total cart value using reduce
const totalValue = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
document.getElementById("cartTotal-Value").innerHTML = `₱${totalValue}`;