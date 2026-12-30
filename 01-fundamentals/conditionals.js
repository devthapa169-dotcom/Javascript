// CONDITIONAL STATEMENTS

const amountDue = 750;

if (amountDue > 0) {
  console.log("Payment is pending");
} else if (amountDue === 0) {
  console.log("No payment is due");
} else {
  console.log("Check the amount");
}

// Nested conditions: completion takes priority over due-date status.
const isCompleted = false;
const daysUntilDue = -2;

if (isCompleted) {
  console.log("Transaction completed");
} else {
  if (daysUntilDue < 0) {
    console.log("Overdue");
  } else if (daysUntilDue === 0) {
    console.log("Due today");
  } else {
    console.log("Upcoming");
  }
}

// switch is useful when comparing one value against fixed options.
const paymentMode = "UPI";

switch (paymentMode) {
  case "CASH":
    console.log("Cash payment");
    break;
  case "UPI":
    console.log("UPI payment");
    break;
  case "CARD":
    console.log("Card payment");
    break;
  default:
    console.log("Unknown payment mode");
}

// Ternary operator: concise choice between two expressions.
const status = amountDue > 0 ? "Pending" : "Paid";
console.log(status);

// Validate text after removing leading and trailing whitespace.
const customerName = "   ";
if (customerName.trim() === "") {
  console.log("Customer name is required");
}