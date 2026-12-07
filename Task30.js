let accountBalance = 50000;
let transactionType = "Withdraw";
let transactionAmount = 10000;
let accountStatus = "active";
let dailyCount = 2;
let transferFee = 0;

if (accountStatus == "active") {
    if (transactionAmount > 0) {
        if (transactionType == "Deposit") {
            accountBalance = accountBalance + transactionAmount;
            console.log("Deposit Successful");
            if (transactionAmount > 500000) {
                console.log("Verification Required for Large Deposit");
            }
            console.log("Updated Balance: LKR " + accountBalance);
        } else if (transactionType == "Withdraw") {
            if (dailyCount < 5) {
                if (transactionAmount <= accountBalance) {
                    accountBalance = accountBalance - transactionAmount;
                    console.log("Withdraw Successful");
                    console.log("Updated Balance: LKR " + accountBalance);
                    if (accountBalance < 1000) {
                        console.log("Balance Below LKR 1000");
                    }
                } else {
                    console.log("Insufficient Balance");
                }
            } else {
                console.log(" Daily Limit Reached ");
            }
        } else if (transactionType == "Transfer") {
            transferFee = 100;
            if (transactionAmount + transferFee <= accountBalance) {
                accountBalance = accountBalance - transactionAmount - transferFee;
                console.log("Transfer Successful");
                console.log("Transfer Fee: LKR " + transferFee);
                console.log("Updated Balance: LKR " + accountBalance);
            } else {
                console.log(" Insufficient Balance for Transfer + Fee");
            }
        } else {
            console.log("Invalid Transaction Type");
        }
    } else {
        console.log("Invalid Amount");
    }
} else {
    console.log("Account is Inactive");
}