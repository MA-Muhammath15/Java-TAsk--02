let availableStock = 20;
let requestedQuantity = 18;
let productPrice = 10000;

if (availableStock == 0) {
    console.log("Out of Stock");
} else if (requestedQuantity > availableStock) {
    console.log("Rejected Requested quantity exceeds stock");
} else {
    let remainingStock = availableStock - requestedQuantity;
    let totalPrice = requestedQuantity * productPrice;

    console.log("Remaining Stock: " + remainingStock);
    console.log("Total Price: LKR " + totalPrice);

    if (remainingStock < 5) {
        console.log("Low Stock Alert!");
    }
    if (totalPrice > 100000) {
        console.log("Manager Approval");
    }
}