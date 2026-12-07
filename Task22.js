let currentBalance = 500;
let rechargeAmount = 1200;
let customerType = "Premium";
let bonusPercent = 0;

if (rechargeAmount > 0) {
    if (rechargeAmount > 1000) {
        bonusPercent = 10;
    } else if (rechargeAmount > 500) {
        bonusPercent = 5;
    } else {
        bonusPercent = 0;
    }

    if (customerType == "Premium") {
        bonusPercent = bonusPercent + 5;
    }

    let bonus = rechargeAmount * bonusPercent / 100;
    let finalBalance = currentBalance + rechargeAmount + bonus;

    console.log("Recharge Successful");
    console.log("Bonus Percent: " + bonusPercent + "%");
    console.log("Bonus: LKR " + bonus);
    console.log("Final Balance: LKR " + finalBalance);

} else {
    console.log("Recharge must be above 0");
}