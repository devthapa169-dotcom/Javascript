// VARIABLES AND DATA TYPES

// const: use when the variable should not be reassigned.
const shopName = "Dev Store";

// let: use when the value may change.
let customerCount = 12;
customerCount = customerCount + 1;

// Common data types
const customerName = "Aman";       // string
const amountDue = 450;             // number
const isPaid = false;              // boolean
let paymentDate;                   // undefined
const discount = null;             // intentionally empty

// Check a value's type
console.log(typeof customerName);  // "string"
console.log(typeof amountDue);     // "number"
console.log(typeof isPaid);        // "boolean"

// Convert values explicitly
const priceText = "250";
const price = Number(priceText);
const displayPrice = String(price);

console.log(price + 50);           // 300
console.log(displayPrice);         // "250"

// Template literal
console.log(`Welcome to ${shopName}, ${customerName}!`);

// const prevents reassignment, but an object/array declared with const
// can still have its contents changed.