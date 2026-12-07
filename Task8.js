let age = 30;
let monthlySalary = 80000;
let existingLoanPayment = 20000;
let requestedLoan = 500000;

if (age >= 21 && age <= 60) {
        if (monthlySalary >= 50000) {
            if (existingLoanPayment <= monthlySalary * 0.40) {
                console.log("Eligible!");
                if (monthlySalary > 150000) {
                    console.log("Category: Premium");
                } else {
                    if (monthlySalary > 75000) {
                        console.log("Category: Standard");
                    } else {
                        console.log("Category: Basic");
                    }
                }
            } else {
                console.log("Rejected: Existing > 40%");
            }
        } else {
            console.log("Rejected: Salary low");
        }
}

else {
    console.log("Rejected: Age must be 21-60");
}


