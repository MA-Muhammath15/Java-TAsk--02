let totalDays = 100;
let attendedDays = 55;
let assignment = 55;

let attendancePercentage = (attendedDays / totalDays) * 100;
console.log("Attendance:", attendancePercentage + "%");

if (attendancePercentage >= 90 && assignment >= 80){
    console.log("Excellent");
}
 else if (attendancePercentage >= 75) {
        console.log("Eligible for Examination");
     }

        
else if (attendancePercentage >= 60) {
            console.log("Warning");

            }

 else {
    console.log("Not Eligible");
}