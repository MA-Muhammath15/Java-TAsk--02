let maths = 58;
let science = 55;
let english = 56;
let familyIncome = 90000;

let average = (maths + science + english) / 3;
console.log("Average:", average);

if (average >= 85 && familyIncome < 100000) {
    console.log("100% Scholarship");
} else if (average >= 75 && familyIncome < 150000) {
    console.log("50% Scholarship");
} else {
    console.log("Scholarship Rejected");
}