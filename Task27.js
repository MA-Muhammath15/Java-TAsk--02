let customerAge = 30;
let annualIncome = 2500000;
let coverageAmount = 1000000;
let previousClaims = 4;
let baseRate = 0;
let extraPercent = 0;

if (customerAge > 0 && coverageAmount > 0) {
    if (customerAge < 25) {
        baseRate = 15;
    } else if (customerAge <= 40) {
        baseRate = 10;
    } else {
        baseRate = 12;
    }

    let basePremium = coverageAmount * baseRate / 100;
    let finalPremium = basePremium;

    if (previousClaims > 3) {
        extraPercent = 5;
        finalPremium = finalPremium + (basePremium * extraPercent / 100);
        console.log("Extra Charge for Claims: 5%");
    }

    if (annualIncome > 2000000) {
        let discount = finalPremium * 5 / 100;
        finalPremium = finalPremium - discount;
        console.log("High Income Discount: LKR " + discount);
    }

    console.log("Base Rate: " + baseRate + "%");
    console.log("Base Premium: LKR " + basePremium);
    console.log("Annual Premium: LKR " + finalPremium);

} else {
    console.log("Invalid Age or Coverage Amount");
}