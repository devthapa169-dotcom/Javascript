// OPERATORS

const price = 800;
const paid = 300;

// Arithmetic operators
console.log(price + paid);  // 1100
console.log(price - paid);  // 500
console.log(price * 2);     // 1600
console.log(price / 2);     // 400
console.log(price % 300);   // 200 (remainder)
console.log(2 ** 3);        // 8 (exponent)

// Comparison operators return true or false
console.log(price > paid);   // true
console.log(price === 800);  // true
console.log(price !== paid); // true

// Logical operators
const isCustomerKnown = true;
const hasDue = true;
console.log(isCustomerKnown && hasDue); // true
console.log(isCustomerKnown || false);  // true
console.log(!hasDue);                   // false

// || uses the right side when the left side is falsy.
// ?? uses the right side only when the left side is null or undefined.
const customerName = "" || "Walk-in customer";
const phoneNumber = null ?? "Not provided";

console.log(customerName);
console.log(phoneNumber);

// Increment: post-increment returns the old value first.
let count = 4;
console.log(count++); // 4
console.log(count);   // 5

// Pre-increment changes the value before returning it.
console.log(++count); // 6

// toFixed() returns a string, so use it for display formatting.
const total = 125.5;
console.log(total.toFixed(2)); // "125.50"