// FUNCTIONS

// Function declaration
function greetCustomer(name) {
  return `Hello, ${name}!`;
}

console.log(greetCustomer("Aman"));

// Parameters can have default values.
function calculateTotal(price, quantity = 1) {
  return price * quantity;
}

console.log(calculateTotal(200, 3)); // 600
console.log(calculateTotal(200));    // 200

// A function without an explicit return gives undefined.
function showShopName() {
  console.log("Dev Store");
}

const result = showShopName(); // prints Dev Store
console.log(result);           // undefined

// Function expression
const calculateBalance = function (owed, paid) {
  return owed - paid;
};

console.log(calculateBalance(1000, 350)); // 650

// Arrow function
const isFullyPaid = (owed, paid) => owed - paid === 0;

console.log(isFullyPaid(500, 500)); // true
console.log(isFullyPaid(500, 200)); // false

// Keep one clear responsibility per function.
function calculatePercentagePaid(owed, paid) {
  if (owed <= 0) {
    return 0;
  }

  return Math.round((paid / owed) * 100);
}

console.log(calculatePercentagePaid(800, 200)); // 25