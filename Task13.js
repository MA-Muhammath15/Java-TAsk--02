let productPrice = 20000;
let quantity = 3;
let membership = "Premium";
let deliveryLocation = "Colombo";
let subtotal = 0;
let discount = 0;
 let deliveryFee = 0;

if (quantity <= 0) {
    console.log("Invalid Quantity");
} else {
    let subtotal = productPrice * quantity;
    
    if (membership == "Premium") {
        discount = subtotal * 10 / 100;
    }

    let afterDiscount = subtotal - discount;
   
    if (afterDiscount > 20000) {
        deliveryFee = 0;
        console.log("Free Delivery!");
    } else {
        deliveryFee = 500;
    }

    let finalBill = afterDiscount + deliveryFee;

    console.log("Subtotal: LKR " + subtotal);
    console.log("Discount: LKR " + discount);
    console.log("Delivery Fee: LKR " + deliveryFee);
    console.log("Total Bill: LKR " + finalBill);

    if (finalBill > 50000) {
        console.log("Manager Approval Required!");
    }
}