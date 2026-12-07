let age = 20;
let qualification = "A/L";
let programmingExperience = "yes";
let budget = 50000;

let selectedCourse = "";

if (age > 16) {
}  if (qualification == "A/L" || qualification == "Degree") {
    if (programmingExperience == "yes") {
        selectedCourse = "Advanced Programming";
    } else {
        selectedCourse = "Beginner Programming";
    }

    console.log("Selected Course:", selectedCourse);
} 
else {
    console.log("Rejected");
}