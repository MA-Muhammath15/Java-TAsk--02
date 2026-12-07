let customerAge = 25;
let numberOfDays = 5;
let roomType = "Deluxe";
let availableRooms = 5;
let membership = "Premium";
let ratePerDay = 0;
let discountPercent = 0;

if (customerAge >= 18) {
    if (availableRooms > 0) {
        if (roomType == "Standard") {
            ratePerDay = 5000;
        } else if (roomType == "Deluxe") {
            ratePerDay = 8000;
        } else if (roomType == "Luxury") {
            ratePerDay = 15000;
        }

        if (membership == "Premium") {
            discountPercent = 10;
        } else {
            discountPercent = 0;
        }

        if (numberOfDays > 7) {
            discountPercent = discountPercent + 5;
        }

        let baseCost = ratePerDay * numberOfDays;
        let discount = baseCost * discountPercent / 100;
        let finalPayment = baseCost - discount;

        console.log("Booking Successful");
        console.log("Rate per Day: LKR " + ratePerDay);
        console.log("Base Cost: LKR " + baseCost);
        console.log("Discount: LKR " + discount);
        console.log("Final Payment: LKR " + finalPayment);

    } else {
        console.log("Rooms not available");
    }
} else {
    console.log("Rejected Must be 18 or above");
}