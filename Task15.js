let basicSalary = 100000;
let yearsOfService = 12;
let performanceRating = 5;
let attendance = 96;
let bonusPercent = 0;

if (attendance > 80) {

      if (yearsOfService > 5) {
        bonusPercent = 10;
    } else if (yearsOfService > 10) {
        bonusPercent = 20;
    } else {
        bonusPercent = 0;
    }

    if (performanceRating == 5) {
        bonusPercent = bonusPercent + 10;
    }

    if (attendance > 95 && performanceRating == 5) {
        bonusPercent = bonusPercent + 5;
    }


let totalBonus = basicSalary * bonusPercent / 100;
let finalSalary = basicSalary + totalBonus;

console.log("Bonus %: " + bonusPercent + "%");
console.log("Total Bonus: LKR " + totalBonus);
console.log("Final Salary: LKR " + finalSalary);
  
} 
else {
      
    console.log("No Bonus - Low Attendance");
  }