//  odd or even
// var num = Number(prompt("Enter a number: "));

// if (num % 2 === 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }
// pass or fail
// var score = Number(prompt("Enter student's score: "));

// if (score >= 50) {
//     console.log("Pass");
// } else {
//     console.log("Fail");
// }
// multiplication table
// var num = Number(prompt("Enter a number: "));

// for (var i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + num * i);
// }
// simple counter 1to 10
// for (var i = 1; i <= 10; i++) {
//     console.log(i);
// }
// countdown from 10 to 
// for (var i = 10; i >= 1; i--) {
//     console.log(i);
// }
// console.log("Blast off!");1
// user name and password login
// var users = {
//     "mudassir": "arain123",
//     "ali": "123arain"
// };

// var username = prompt("Enter username: ");

// if (username in users) {
//     var password = prompt("Enter password: ");
//     if (users[username] === password) {
//         console.log("Login Successful");
//     } else {
//         console.log("Incorrect Password");
//     }
// } else {
//     console.log("Username not found");
// }
// shopping discount
var isMember = prompt("Are you a member? yes/no: ").toLowerCase();
var bill = Number(prompt("Enter your bill amount: $"));

if (isMember === "yes") {
    if (bill > 100) {
        var discount = bill * 0.10;
        console.log("Discount Applied: $" + discount);
        console.log("Final Bill: $" + (bill - discount));
    } else {
        console.log("Bill must be over $100 for discount");
    }
} else {
    console.log("No discount for non-members");
}