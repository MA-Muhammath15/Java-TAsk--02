let student1 = 45;
let student2 = 97;
let student3 = 30;

let highest = Math.max(student1, student2, student3);

let lowest = Math.min(student1, student2, student3);

let average = (student1 + student2 + student3) / 3;

console.log("Highest Mark: " + highest);
console.log("Lowest Mark: " + lowest);
console.log("Class Average: " + average);


if (student1 === student2 || student2 === student3 || student1 === student3) {
    console.log("Tie");
}


 else if (highest > 90) {
    console.log("Outstanding Class Performance");
}

else if (average < 40) {
    console.log("Class Needs Improvement");
}

else {
    console.log("Class Average");
}