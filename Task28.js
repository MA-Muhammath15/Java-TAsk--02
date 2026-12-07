let studentAttendance = 80;
let assignmentCompletion = 85;
let examFeeStatus = "paid";
let accountStatus = "active";

if (accountStatus == "active") {
    if (studentAttendance >= 75) {
        if (assignmentCompletion >= 80) {
            if (examFeeStatus == "paid") {
                console.log("Eligible for Examination");
            } else {
                console.log("Not Eligible Exam Fee Not Paid");
            }
        } else {
            console.log("Not Eligible Assignments Less Than 80%");
        }
    } else {
        console.log("Not Eligible Attendance Less Than 75%");
    }
} else {
    console.log("Not Eligible Account Not Active");
}