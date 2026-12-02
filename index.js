// Write your solution in this file!
// Task 1: Global scope
const burgers = ["Hamburger", "Cheeseburger"];

// Task 2: Global scope
let featuredDrink = "Strawberry Milkshake";
window.featuredDrink = featuredDrink;

// Task 3: Function scope
function addBurger() {
    const newBurger = "Flatburger";
    burgers.push(newBurger);
}

// Task 4: Block scope
if(true) {
    const anotherNewBurger = "Maple Bacon Burger";
    burgers.push(anotherNewBurger);
}

// Task 5: Change featured drink
function changeFeaturedDrink() {
    featuredDrink = "The JavaShake";
    window.featuredDrink = featuredDrink;
}
