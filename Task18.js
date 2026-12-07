let currentStock = 40;
let minimumStock = 50;
let sellingPrice = 1200;
let supplierPrice = 1000;
let availableBudget = 80000;
let quantity = 0;
let purchaseCost = 0;
let profitPerUnit = 0;
let profitMargin = 0;

if (currentStock < minimumStock) {
    if (currentStock >= 0 && supplierPrice > 0) {

        quantity = 100 - currentStock;
        purchaseCost = quantity * supplierPrice;
        profitPerUnit = sellingPrice - supplierPrice;
        profitMargin = profitPerUnit / sellingPrice * 100;

        console.log("Purchase Needed");
        console.log("Quantity Needed: " + quantity);
        console.log("Purchase Cost: LKR " + purchaseCost);
        console.log("Profit per Unit: LKR " + profitPerUnit);
        console.log("Profit Margin: " + profitMargin + "%");

        if (purchaseCost <= availableBudget) {
            console.log("Budget is Sufficient. Can Purchase!");
        } else {
            console.log("Budget is NOT Sufficient!");
        }

        if (profitMargin < 10) {
            console.log("Low Profit Margin");
        }

    } else {
        console.log("Invalid Stock or Price");
    }
} else {
    console.log("Stock is sufficient. No need to purchase.");
}