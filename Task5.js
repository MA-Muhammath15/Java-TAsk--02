let age = 19;
let qualification = "A/L";
let hasExperience = "yes";
let budget = 60000;
let selectedCourse = "";
let courseFee = 0;

if (age < 16) {
    console.log("Rejected Age Below 16");
} else {
    if (qualification == "A/L" || qualification == "above") {
        if (hasExperience == "yes") {
            selectedCourse = "Advanced Programming";
            courseFee = 50000;
        } else {
            selectedCourse = "Beginner Programming";
            courseFee = 30000;
        }
    } else if (qualification == "O/L") {
        if (age >= 18) {
            selectedCourse = "Basic Programming";
            courseFee = 20000;
        } else {
            console.log("Rejected! Need Age 18 for O/L");
        }
    }

    if (selectedCourse != "") {
        console.log("Selected Course: " + selectedCourse);
        console.log("Course Fee: LKR " + courseFee);
        if (budget >= courseFee) {
            console.log("Budget Sufficient - Enrolled");
        } else {
            console.log("Budget Not Enough");
        }
    }
}