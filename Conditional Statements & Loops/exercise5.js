//
let d1 = 1;
do {
  console.log(d1);
  d1++;
} while (d1 <= 10);
 
//
let sumDoWhile = 0;
let d2 = 1;
do {
  sumDoWhile += d2;
  d2++;
} while (d2 <= 100);
console.log("Sum:", sumDoWhile);
 
//
let userNumber;
do {
  userNumber = Number(prompt("Enter a number greater than 10:"));
} while (userNumber <= 10);
console.log("Valid number entered:", userNumber);

 
//
const secretNumber = Math.floor(Math.random() * 10) + 1;
let guess;
do {
  guess = Number(prompt("Guess a number between 1 and 10:"));
  if (guess !== secretNumber) {
    console.log("Wrong! Try again.");
  }
} while (guess !== secretNumber);
console.log("Correct! The number was", secretNumber);

