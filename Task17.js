let vehicleType = "Car";
let rentalDays = 10;
let customerAge = 25;
let licenseStatus = "Valid";
let ratePerDay = 0;
let discountPercent = 0;

if (customerAge >= 21) {
    if (licenseStatus == "Valid") {

        if (vehicleType == "Bike") {
            ratePerDay = 2000;
        } else if (vehicleType == "Car") {
            ratePerDay = 5000;
        } else if (vehicleType == "Van") {
            ratePerDay = 8000;
        }

        if (rentalDays > 15) {
            discountPercent = 20;
        } else if (rentalDays > 7) {
            discountPercent = 10;
        } else {
            discountPercent = 0;
        }

        let baseCost = ratePerDay * rentalDays;
        let discount = baseCost * discountPercent / 100;
        let totalCost = baseCost - discount;

        console.log("Rental Successful");
        console.log("Rate per Day: LKR " + ratePerDay);
        console.log("Base Cost: LKR " + baseCost);
        console.log("Discount: LKR " + discount);
        console.log("Total Rental Cost: LKR " + totalCost);

    } else {
        console.log("Rejected! Valid license required");
    }
} else {
    console.log("Rejected! Must be 21 or above");
}