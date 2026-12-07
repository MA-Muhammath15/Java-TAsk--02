let customerPackage = "Dialog";
let dataUsage = 95;
let monthlyLimit = 100;
let usagePercent = 0;
let extraUsage = 0;
let extraCharge = 0;

if (dataUsage >= 0 && monthlyLimit > 0) {
    usagePercent = dataUsage / monthlyLimit * 100;

    if (dataUsage > monthlyLimit) {
        extraUsage = dataUsage - monthlyLimit;
        extraCharge = extraUsage * 100;
        console.log("Usage: " + usagePercent + "%");
        console.log("Critical Warning - Limit Exceeded!");
        console.log("Extra Usage: " + extraUsage + " GB");
        console.log("Extra Charge: LKR " + extraCharge);
    } else {
        if (usagePercent > 80) {
            console.log("Usage: " + usagePercent + "%");
            console.log("Critical Warning!");
        } else {
            if (usagePercent >= 50) {
                console.log("Usage: " + usagePercent + "%");
                console.log("Warning!");
            } else {
                console.log("Usage: " + usagePercent + "%");
                console.log("Normal");
            }
        }
    }
} else {
    console.log("Invalid Data Usage or Limit");
}