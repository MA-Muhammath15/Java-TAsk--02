let vehicleType = "Car";
let speedLimit = 60;
let actualSpeed = 85;
let previousViolations = 4;
let outOfSpeed = 0;
let fine = 0;

if (actualSpeed >= 0 && speedLimit > 0) {
    outOfSpeed = actualSpeed - speedLimit;

    if (outOfSpeed <= 0) {
        console.log("No Fine. Within the Limit");
    } else {
        if (outOfSpeed <= 10) {
            fine = 1000;
        } else if (outOfSpeed <= 20) {
            fine = 2000;
        } else {
            fine = 5000;
        }

        console.log("Excess Speed: " + outOfSpeed + " km/h");
        console.log("Fine: LKR " + fine);

        if (previousViolations > 3) {
            console.log("High Risk Driver");
        }
    }
} else {
    console.log("Invalid Speed");
}