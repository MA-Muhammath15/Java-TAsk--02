let username = "admin";
let password = "1234";
let accountStatus = "active";
let failedAttempts = 5;

let correctUsername = "admin";
let correctPassword = "1234";

if (failedAttempts <= 3) {
    if (accountStatus == "active") {
        if (username == correctUsername) {
            if (password == correctPassword) {
                console.log("Welcome! Login Successful");
            } else {
                console.log("Incorrect Password");
            }
        } else {
            console.log("Incorrect Username ");
        }
    } else {
        console.log("Your Account is Not Active");
    }
   
} else {
     console.log("Failed Attempts");
}