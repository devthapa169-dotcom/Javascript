// Object method
// Create an object called customer with:
// - name: "Rahul"
// - balance: 2500
// - A method called showDetails() that prints the customer's name and balance using this.

const customerDev = {
    name : "Rahul",
    balance : 2500,
    showDetails() {
        console.log(this.name);
        console.log(this.balance);
    }
};

customerDev.showDetails();

// Create a shop object with:
// - Owner: "Dev"
// - City: "Dehradun"
// - A nested contact object containing phone number and email.
// Then update the city to "Delhi" and print the updated city.
const shopDev = {
    Owner : "Dev",
    city : "Dehradun",
    contact : {
        phone : "9897545120",
        email : "peterparker150808@gmail.com"
    }
};

shopDev.city = "Delhi";
console.log(shopDev.city);

// Create a product object with:
// - Name: "Laptop"
// - Price: 50000
// - Nested specifications object with RAM: "16GB" and storage: "512GB SSD".
// Use spread syntax to create a copy called updatedProduct.

// Change the copied product's price to 45000.

// Print both prices. Then explain whether changing the nested specifications in the copy would also affect the original.
const product = {
    Name : "Laptop",
    Price : 50000, 
    Specification : {
        RAM : "16GB",
        storage : "512GB SSD"
    }
};

const updatedProduct = {...product};
updatedProduct.Price = 45000;
console.log(updatedProduct.Price);
console.log(product.Price);

// Create an object named creditRecord containing:
// - Customer name: "Aman"
// - A nested purchase object with:
//   - totalAmount: 3000
//   - paidAmount: 1000
// - A method getDue() that calculates and returns the remaining amount using this.
// Then:
// 1. Print the remaining amount.
// 2. Change paidAmount to 1500.
// 3. Print the remaining amount again.
const creditRecord = {
    name : "Aman",
    purchase : {
        totalAmount: 3000,
        paidAmount: 1000 
    },
    getDue() {
        return this.purchase.totalAmount-this.purchase.paidAmount
    }
}
console.log(creditRecord.getDue());
creditRecord.purchase.paidAmount = 1500;
console.log(creditRecord.getDue());