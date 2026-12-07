let units = 120;

if (units > 0) {
    if (units <= 30) {
        bill = units * 8;
    } else {
        if (units <= 60) {
            bill = (30 * 8) + (units - 30) * 10;
        } else {
            if (units <= 100) {
                bill = (30 * 8) + (30 * 10) + (units - 60) * 16;
            } else {
                bill = (30 * 8) + (30 * 10) + (40 * 16) + (units - 100) * 25;
                bill = bill + bill * 0.10;
            }
        }
    }
    console.log("Total Bill: LKR " + bill);
    if (bill > 5000) {
        console.log("High Electricity Usage");
    }
} else {
    console.log("you have  no units");
}

