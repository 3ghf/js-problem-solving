//question 1
// var getName = window.prompt("What is your name?");
// var getAge =Number( window.prompt("How old are you?"));
// var getYear =Number( window.prompt("what is your birthyear?"));
// console.log("Hello " + getName + "! You are " + getAge + " years old and you were born around " + getYear);


//question 2
// var getEgp =Number(window.prompt("enter the ampunt in egp"));
// var getUsd= getEgp /47.22;
// var getEur= getEgp /54.35;
// var getGbp= getEgp /61.95;
// console.log(  getEgp +"EGP =  " +getUsd.toFixed(2) +"USD " + getEur.toFixed(2) +" EUR "+ getGbp.toFixed(2) +" GBP ");


//question 3
// var getNum = Number(window.prompt("Enter the number"));
// var result;

// if( getNum%2 === 0 ){
//     result= getNum + " is even";

// }
// else{
//     result= getNum + " is odd";
// }
// console.log(result);


// question 4
// var hour =22;

// if (hour<=11){
//     console.log("Good Morning")
// }
// else if (hour<=17){
//       console.log("Good Afternoon")
// }
// else if(hour <=23){
//     console.log("Good evening")
// }

//question 5
// var score1=Number(window.prompt("Enter the first score"));
// var score2=Number(window.prompt("Enter the second score"));
// var score3=Number(window.prompt("Enter the third score"));
// var getAvg=(score1 +score2 +score3 )/3;
// console.log(getAvg);

// if (getAvg>=50){
//     console.log("pass")
// }
// else{
//     console.log("fail")
// }

//question 6
// var num1 = Number(window.prompt("Enter the first number:"));
// var num2 = Number(window.prompt("Enter the second number:"));
// var operator = window.prompt("Enter an operator:");
// var result;
// switch (operator){
//     case "+":
//         result= num1 +num2;
//         break;
//             case "-":
//         result= num1 - num2;
//         break;

//               case "*":
//         result= num1 * num2;
//         break;
//                case "/":
//         result= num1 / num2;
//         break;



// }
// console.log(result);


//question 7
// var num=10;

// for(var i=0 ; i<=10 ;i++){
//       console.log(num + " x " + i + " = " + num * i);
// }

//question 8
// var result="" ;

// for (var i = 2; i <= 10; i += 2) {
//   result = result + i;
// }

// console.log(result);

// question 9
// var result = 1;

// for (var i = 5; i >= 1; i--) {
//   result = result * i;
// }

// console.log(result);

//question 10
// var n = 1;

// while (n * n <= 50) {
//   n++;
// }

// console.log(n);

//question 11
// var num1 = Number(window.prompt("Enter the first number"));
// var num2 = Number(window.prompt("Enter the second number"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping num1=" + num1 + ", num2=" + num2);

//question 12
// var getAge = Number(window.prompt("Enter your age:"));
// var hasTicket=Boolean(window.prompt("you have a ticket?"))
// var result;
// if (getAge >= 18 || hasTicket) {
//   result = true;
// } else {
//   result = false;
// }
// console.log("Access granted:" +result);

//question 13

// var a = Number(window.prompt("Enter the number of a"));
// var b = Number(window.prompt("Enter the number of b"));
// var c = Number(window.prompt("Enter the number of c"));
// var result;

// if (a>b && a>c){
//     result= a;
// }
// else if(b>a && b>c){
//     result= b;
// }
// else{
//     result=c;
// }
// console.log("the largest number is:"+ result);

//question 14
// var getHours= Number(window.prompt("Enter the number of hours"));
// var getRate= Number(window.prompt("Enter the rate"));


// var regular;
// var overtime;

// if (getHours > 40) {
//   regular = 40 * getRate;
//   overtime = (getHours - 40) * getRate * 1.5;
// } else {
//   regular = getHours * getRate;
//   overtime = 0;
// }
// var total = regular + overtime;
// console.log("Regular=$"+regular +" Overtime=$"+overtime +" total=$"+total)

//question 15
// var getWeight =Number(window.prompt("Enter your weight"));
// var getHeight=Number(window.prompt("Enter your height"));
// var bmi = getWeight / (getHeight * getHeight);
// var category;

// if(bmi<18.5){
//     category="Underweight";
// }
// else if(bmi<25){
//      category="Normal weight";

// }
// else if(bmi<30){
//      category="Overweight";

// }
// else{
//      category = "Obese";
// }
// console.log("BMI: " + bmi.toFixed(2) + " - " + category);

//question 16
// var getAmount =Number(window.prompt("Enter Amount"));
// var tax = getAmount * 0.10;
// var discount = 0;

// if(getAmount >100){
//     discount= getAmount*0.05;

// }

// var finalPrice = getAmount + tax - discount;
// console.log("Subtotal: $" + getAmount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);

//question 17
// var balance = Number(window.prompt("Enter current balance"));
// var operation = Number(window.prompt("Choose operation: 1 = Balance, 2 = Withdraw, 3 = Deposit"));

// switch (operation) {
//   case 1:
//     console.log("Your balance is: $" + balance);
//     break;

//   case 2:
//     var withdrawAmount = Number(window.prompt("Enter amount to withdraw"));
//     if (withdrawAmount > balance) {
//       console.log("error. Your balance is: $" + balance);
//     } else {
//       balance = balance - withdrawAmount;
//       console.log("Withdrew $" + withdrawAmount + ". New balance: $" + balance);
//     }
//     break;

//   case 3:
//     var depositAmount = Number(window.prompt("Enter amount to deposit"));
//     balance = balance + depositAmount;
//     console.log("Deposited $" + depositAmount + ". New balance: $" + balance);
//     break;

//   default:
//     console.log("Invalid operation");
// }


//question 18
// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }


//question 19
// var rows = Number(window.prompt("Enter the number of rows"));

// for (var i = 1; i <= rows; i++) {
//   var line = "";

//   for (var j = 1; j <= i; j++) {
//     line += "*";
//   }

//   console.log(line);
// }


//question 20
// var num = window.prompt("Enter a number");

// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//   var digit = Number(num[i]);
//   sum = sum + digit;
// }

// console.log("Sum of digits: " + sum);
