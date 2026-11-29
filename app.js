
// Q1. Alert
alert("Welcome to JavaScript");

// Q2. Alert with Variable
var studentName = "Laraib";
alert(studentName);

// Q3. var
var firstName = "Shahzaib";
var lastName = "Khan";
console.log(firstName);
console.log(lastName);

// Q4. let
let age = 15;
age = 16;
console.log(age); // 16

// Q5. const
const country = "Your Country"; 
console.log(country);

// Q6. Prompt
var userName = prompt("Please enter your name:");
alert("Welcome, " + userName + "!");

// Q7. Prompt with Numbers
var num1 = Number(prompt("Enter the first number:"));
var num2 = Number(prompt("Enter the second number:"));
var sum = num1 + num2;
console.log("Sum = " + sum);

// Q8. Arithmetic Operators
var a = 20;
var b = 10;
console.log("Addition: " + (a + b));        
console.log("Subtraction: " + (a - b));    
console.log("Multiplication: " + (a * b));  
console.log("Division: " + (a / b));        

// Q9. Modulus Operator
var number = Number(prompt("Enter a number:"));
var remainder = number % 2;
console.log("Remainder when " + number + " is divided by 2 = " + remainder);

// Q10. Mini Calculator
var x = Number(prompt("Calculator: Enter the first number:"));
var y = Number(prompt("Calculator: Enter the second number:"));
console.log("Addition: " + (x + y));
console.log("Subtraction: " + (x - y));
console.log("Multiplication: " + (x * y));
console.log("Division: " + (x / y));