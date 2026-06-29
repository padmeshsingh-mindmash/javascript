let marks = Number(prompt("Enter your Marks :"));
let grade;

if (marks >= 90) {
  grade = "Grade = A";
} else if (marks >= 80 && marks < 90) {
  grade = "Grade = B";
} else if (marks >= 70 && marks < 80) {
  grade = "Grade = C";
} else if (marks >= 60 && marks < 70) {
  grade = "Grade = D";
} else {
  grade = "Grade E";
}

alert("Grade:" + grade);
console.log("Grade:", grade);
