let yearsOfExperience = 4;
let performanceScore = 70;
let attendancePercent = 95;
let completedProjects = 6;

if (yearsOfExperience >= 2) {
    if (performanceScore >= 75) {
        if (attendancePercent >= 90) {
            if (completedProjects >= 5) {
                console.log("Eligible for Promotion");
                if (performanceScore > 90) {
                    console.log("Senior Promotion");
                } else if (performanceScore > 80) {
                    console.log("Team Leader Promotion");
                } else {
                    console.log("Junior Promotion Eligible");
                }
            } else {
                console.log("Not Eligible Projects Less Than 5");
            }
        } else {
            console.log("Not Eligible Low Attendance");
        }
    } else {
        console.log("Not Eligible Low Performance Score");
    }
} else {
    console.log("Not Eligible Low Experience");
}