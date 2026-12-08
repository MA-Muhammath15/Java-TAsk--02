let patientAge = 65;
let bodyTemperature = 100;
let heartRate = 85;
let oxygenLevel = 82;
let priority = "";

if (oxygenLevel < 100) {
    if (bodyTemperature > 0 && heartRate > 0) {
        priority = "Emergency";
        console.log("Priority: " + priority);
        console.log("Immediate Treatment Required");
    } else {
        console.log("person is dead");
    }
} else {
    if (bodyTemperature > 100 || heartRate > 100) {
        priority = "High Priority";
        console.log("Priority: " + priority);
        console.log("Doctor Check Now");
    } else {
        priority = "Normal Priority";
        console.log("Priority: " + priority);
        console.log("Normal Checkup");
    }
}