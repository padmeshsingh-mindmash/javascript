let num1 = Number(prompt("Enter 1st number:"));
let operator = prompt("Enter operator ( +,-,*,/)");
let num2 = Number(prompt("Enter 2nd number:"));
let result;

if (operator === "+") {
  result = num1 + num2;
} else if (operator === "-") {
  result = num1 - num2;
} else if (operator === "*") {
  result = num1 * num2;
} else if (operator === "/") {
  if (num2 !== 0) {
    result = num1 / num2;
  } else {
    ("Error! Division by zero is not allowed.");
  }
} else {
  result = "Invalid operator!";
}
alert("Result: " + result);
console.log("Result:", result);
