let depositAmount = 100000;
let accountType = "Fixed";
let depositMonths = 12;

if (depositAmount >= 10000) {
    if (accountType == "Savings") {
        let rate = 5;
        let interest = depositAmount * rate / 100 * depositMonths / 12;
        console.log("Interest: LKR " + interest);
        console.log("Final Balance: LKR " + (depositAmount + interest));
    } else {
        if (accountType == "Fixed") {
            if (depositMonths >= 6) {
                if (depositMonths <= 11) {
                    rate = 7;
                } else {
                    if (depositMonths <= 23) {
                        rate = 8;
                    } else {
                        rate = 10;
                    }
                }
                let interest = depositAmount * rate / 100 * depositMonths / 12;
                console.log("Rate: " + rate + "%");
                console.log("Interest: LKR " + interest);
                console.log("Final Balance: LKR " + (depositAmount + interest));
            } else {
                console.log("Fixed Deposit needs minimum 6 months");
            }
        } else {
            console.log("Invalid account type");
        }
    }
} else {
    console.log("Minimum deposit is Rs:10000");
}