/*
You are working as a developer for a local café that needs a system to track 
customer orders. The café serves drinks and pastries, and orders are stored in a 
2D array, where each row represents a category (drinks or pastries), and each 
column represents an order within that category. 
Your task is to use the .length property to track the number of items in the 
café’s order system dynamically. 
Tasks 
Task 1: Create the Order System 
Create a multi-dimensional array called orders with two rows: 
● The first row stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”). 
● The second row stores three pastry orders (e.g., “Croissant”, “Muffin”, 
“Bagel”). */

let orders = [
    ["Latte", "Tea", "Espresso"],
    ["Croissant", "Muffin", "Bagel"]
];
//console.log(orders);

/* Task 2: Log the number of drinks and number of pastries by using .length on each 
row. */

console.log("Number of drinks: ", orders[0].length, "\nNumber of pastries: ", orders[1].length);

/* Task 3: Access Orders Using Bracket Notation  
Use bracket notation to log a specific drink and a specific pastry using 
hardcoded numbers. For example, you might want to log the first drink and last 
pastry. Do this for three combinations. */

console.log("Third Drink and First Pastry Order: ", orders[0][2],",", orders[1][0]);
console.log("Second Drink and Third Pastry Order: ", orders[0][1],",", orders[1][2]);
console.log("First Drink and Second Pastry Order: ", orders[0][0],",", orders[1][1]);

// Task 4: Access Orders Dynamically with Variables 

let category = 0;
let orderNumber = 0;

let dynamicOrder = orders[category][orderNumber];
console.log("Customer Order Item:", orders[category][orderNumber]);


/*Task 5: Write a loop that logs all the items in the drink category, ensuring the loop 
dynamically adjusts to the number of items using .length.  */

console.log("Drink Menu: ");
let i = 0;
for (let j = 0; j < orders[i].length; j++) {
 console.log(orders[i][j]);
 }


/*Task 6: Add a New Order & Track Length 
Suppose a new order has been placed: a customer ordered a flat white. Add “flat 
white” to the drinks category dynamically. Log the updated number of drinks after 
the addition. 
Declare two variables and use them with bracket notation to log the selected order 
dynamically.*/
let newMenuItem = "flat white"
let newDrinkOrder = orders[0].push(newMenuItem);
console.log("Updated number of drinks including flat white: ", orders[0].length);