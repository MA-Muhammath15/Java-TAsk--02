let basicSalary = 200000;
let overtimeHours = 10;
let employeeCategory = "Manager";
let allowance = 0;
let tax = 0;

let overtimePayment = overtimeHours * 500;

if (basicSalary > 100000) {
    allowance = basicSalary * 20 / 100;
} else {
    allowance = 0;
}

let grossSalary = basicSalary + allowance + overtimePayment;

if (grossSalary > 200000) {
    tax = grossSalary * 10 / 100;
} else {
    tax = 0;
}

let salary = grossSalary - tax;

console.log("Employee Category: " + employeeCategory);
console.log("Basic Salary: LKR " + basicSalary);
console.log("Overtime Payment: LKR " + overtimePayment);
console.log("Allowance: LKR " + allowance);
console.log("Gross Salary: LKR " + grossSalary);
console.log("Tax: LKR " + tax);
console.log("Total Salary: LKR " + salary);