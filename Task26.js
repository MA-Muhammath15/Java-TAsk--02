let passengerAge = 10;
let ticketClass = "Economy";
let travelDistance = 1200;
let studentStatus = "No";
let ratePerKm = 0;
let discountPercent = 0;

if (travelDistance > 0 && passengerAge > 0) {
    if (ticketClass == "Economy") {
        ratePerKm = 15;
    } else if (ticketClass == "Business") {
        ratePerKm = 30;
    } else if (ticketClass == "First Class") {
        ratePerKm = 50;
    }

    if (passengerAge < 12) {
        discountPercent = 20;
    } else {
        if (studentStatus == "Yes") {
            discountPercent = 10;
        } else {
            discountPercent = 0;
        }
    }

    let basePrice = ratePerKm * travelDistance;
    let discount = basePrice * discountPercent / 100;
    let finalPrice = basePrice - discount;

    if (travelDistance > 1000) {
        finalPrice = finalPrice + 2000;
        console.log("Long Distance Charge 2000");
    }

    console.log("Booking Successful");
    console.log("Base Price: LKR " + basePrice);
    console.log("Discount: LKR " + discount);
    console.log("Final Ticket Price: LKR " + finalPrice);

} else {
    console.log("Invalid Distance or Age");
}