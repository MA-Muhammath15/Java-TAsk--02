let purchaseAmount = 3000;
let customerType = "Premium";
let member = true;
let discount ;

if (purchaseAmount > 50000) {
    discount = 15;
} else {
    if (purchaseAmount > 25000) {
        discount = 10;
    } else {
        if (purchaseAmount > 10000) {
            discount = 5;                                       
        } else {
            discount = 0;
        }
    }
}

if (customerType == "Premium") {
    if (member == true) {
        discount = discount + 5;
    }
}
else {
    console.log("Invalid Customer Type");
}

let discountAmount = purchaseAmount * discount / 100;
let finalBill = purchaseAmount - discountAmount;

console.log("Discount: " + discount + "%");
console.log("Discount Amount: LKR " + discountAmount);
console.log("Final Bill: LKR " + finalBill);