let age = 22;
let maths = 60;
let english = 60;
let science = 60;

let average = (maths + english + science) / 3;

if (age >= 18) {
    if (maths >= 60){
        if (english >= 50){
            if (science >= 50){
                if (average >= 80){
                    console.log("Scholarship eligible");
                }
                else if (average >= 65){
                    console.log("Direct admission eligible");
                }
                else{
                    console.log("Normal admission eligible");
                }
            }
            else{
                console.log("Not Eligible: Science must be 50 or above");
            }

        }
        else{
            console.log("Not Eligible: English must be 50 or above");
        }
    }
    else{
        console.log("Not Eligible: Maths must be 60 or above");
    }

}
else {
    console.log("Not Eligible: Age must be above 18");
}
