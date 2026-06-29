let age = Number(prompt("Enter your age:"));
let result;

if (age < 18) {
  result = "You are minor";
} else if (age >= 18 && age < 60) {
  result = "You are adult";
} else if (age >= 60) {
  result = "You are Senior Citizen";
} else {
  result = "Invalid age";
}

alert("result:" + result);
console.log("Result:", result);
