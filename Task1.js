let tamil = 85;
let english = 80;
let maths = 85;

let total = tamil + english + maths;
let average = total / 3;

console.log("Total:", total);
console.log("Average:", average);

if (tamil < 35 || english < 35 || maths < 35) 
{
    
    console.log("Result: Fail");
} 

else if (average >= 75) 
{

    if (tamil >= 90 && english >= 90 && maths >= 90) 
        {
            console.log("Result: Excellent Performance");
        } 
    else {
    console.log("Result: Distinction");
    }
} 


else if (average >= 65) 
{
    console.log("Result: Credit");
} 
else if (average >= 50) 
{
    console.log("Result: Pass");
}
else 
{
    console.log("Result: Fail");
}

