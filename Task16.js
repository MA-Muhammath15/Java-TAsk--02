let foodBill = 12000;
let customerType = "VIP";
let paymentMethod = "Card";
let numberOfCustomers = 6;
let serviceCharge = 0;
let discountPercent = 0;

if (foodBill > 10000) {
    discountPercent = 10;
} else if (foodBill > 5000) {
    discountPercent = 5;
} else {
    discountPercent = 0;
}

if (customerType == "VIP") {
    discountPercent = discountPercent + 5;
}

if (numberOfCustomers > 5) {
    discountPercent = discountPercent + 5;
}
let discountAmount = foodBill * discountPercent / 100;
let afterDiscount = foodBill - discountAmount;

if (paymentMethod == "Card") {
    serviceCharge = afterDiscount * 2 / 100;
}

let finalBill = afterDiscount + serviceCharge;

console.log("Food Bill: LKR " + foodBill);
console.log("Discount: " + discountPercent + "%");
console.log("Discount Amount: LKR " + discountAmount);
console.log("Service Charge: LKR " + serviceCharge);
console.log("Final Bill: LKR " + finalBill);