let accountBalance = 100000;
let withdrawalAmount = 99500;
let accountStatus = "active";
let withdrawalLimit = 200000;

if (accountStatus === "active") {

        if (withdrawalAmount > 0 && withdrawalAmount <= withdrawalLimit) {

            if (withdrawalAmount <= accountBalance) {

                accountBalance = accountBalance - withdrawalAmount;

                console.log("Withdrawal Successful");
                console.log("Remaining Balance: LKR " + accountBalance);

                if (accountBalance < 1000) {
                    console.log("Low Balance Warning");
                }

            }
            else {
                console.log("your withdrawal amount is greater than your account balance");
            }

        }
        else {
            console.log("Your amount is out of withdrawal limit or less than 0");
        }

}
else {
    console.log("Your account is Not active");
}






