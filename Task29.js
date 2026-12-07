let product1Price = 500;
let product1Qty = 2;
let product2Price = 1200;
let product2Qty = 3;
let product3Price = 800;
let product3Qty = 1;
let membership = "Premium";
let paymentMethod = "Card";
let discountPercent = 0;

let product1Total = product1Price * product1Qty;
let product2Total = product2Price * product2Qty;
let product3Total = product3Price * product3Qty;
let subtotal = product1Total + product2Total + product3Total;

if (subtotal > 0) {
    if (subtotal > 10000) {
        discountPercent = 10;
    } else if (subtotal > 5000) {
        discountPercent = 5;
    } else {
        discountPercent = 0;
    }

    if (membership == "Premium") {
        discountPercent = discountPercent + 5;
    }

    let discount = subtotal * discountPercent / 100;
    let afterDiscount = subtotal - discount;
    let cardCharge = 0;
    let finalBill = afterDiscount;

    if (paymentMethod == "Card") {
        cardCharge = afterDiscount * 2 / 100;
        finalBill = afterDiscount + cardCharge;
        console.log("Card Charge (2%): LKR " + cardCharge);
    }

    console.log("Product 1 Total: LKR " + product1Total);
    console.log("Product 2 Total: LKR " + product2Total);
    console.log("Product 3 Total: LKR " + product3Total);
    console.log("Subtotal: LKR " + subtotal);
    console.log("Discount: LKR " + discount);
    console.log("Final Bill: LKR " + finalBill);

    if (product1Total > product2Total && product1Total > product3Total) {
        console.log("Most Expensive Product: Product 1");
    } else if (product2Total > product1Total && product2Total > product3Total) {
        console.log("Most Expensive Product: Product 2");
    } else {
        console.log("Most Expensive Product: Product 3");
    }

} else {
    console.log("Invalid Bill Amount");
} 