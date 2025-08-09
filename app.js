// This is a single line comment

/*
 This is a multi-line comment.
*/const { hasPassingGrade } = require('./utils.js');


// Student name example
const studentName = "Christian Lescano";
console.log("Student name: " + studentName);

const studentDetails = {
  major: "BSIT",
  year: 4
};


console.log("Student section: " + studentDetails.major);
console.log("Student Graduated: " + studentDetails.year);

// Array example
const grades = [88, 92, 78, 95, 85];
console.log("Grades: "+grades)

const calculateAverage = (grades) => {
  return (grades[0]+grades[1]+grades[2]+grades[3]+grades[4]) 
};

const AverageGrade = calculateAverage(grades)/5;

console.log("Average Grade: "+ AverageGrade);

if(hasPassingGrade(AverageGrade)) {
    console.log("Congratulations! You have a passing average.")
}
else {
console.log(" You need to improve your average grade.")
}    
