//exercise 1
let temperature = 0;

if(temperature < 0){
  console.log("It's freezing");
}
else if(temperature >= 0 && temperature <=15){
  console.log("It's cold");
}
else if(temperature > 15 && temperature <= 25){
  console.log("It's mild");
}
else if(temperature > 25){
  console.log("It's warm");
}

//swithc statement

switch (true) {
  case (temperature < 0):
    console.log("It's freezing");
    break;

  case (temperature >= 0 && temperature <= 15):
    console.log("It's cold");
    break;

  case (temperature > 15 && temperature <= 25):
    console.log("It's mild");
    break;

  case (temperature > 25):
    console.log("It's warm");
    break;
}

// exercise 2
let number = 6;
//
if (number % 2 === 0 && number % 3 === 0) {
  console.log("Divisible by both.");
} else if (number % 2 === 0) {
  console.log("Divisible by 2.");
} else if (number % 3 === 0) {
  console.log("Divisible by 3.");
} else {
  console.log("Not divisible by 2 or 3.");
}
 
//
switch (true) {
  case number % 2 === 0 && number % 3 === 0:
    console.log("Divisible by both.");
    break;
  case number % 2 === 0:
    console.log("Divisible by 2.");
    break;
  case number % 3 === 0:
    console.log("Divisible by 3.");
    break;
  default:
    console.log("Not divisible by 2 or 3.");
}

//exercise 3
//
for (let i = 1; i <= 10; i++) {
  console.log(i);
}
 
//
for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}
 
//
let sumFor = 0;
for (let i = 1; i <= 100; i++) {
  sumFor += i;
}
console.log("Sum:", sumFor);
 
//
const numbers = [1, 2, 3, 4, 5];
for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}
 
//
const numbers2 = [3, 7, 2, 5, 10, 6];
let largest = numbers2[0];
for (let i = 1; i < numbers2.length; i++) {
  if (numbers2[i] > largest) {
    largest = numbers2[i];
  }
}
console.log("Largest number:", largest);

//exercise 4
//
let w1 = 1;
while (w1 <= 10) {
  console.log(w1);
  w1++;
}

//
let w2 = 1;
while (w2 <= 20) {
  if (w2 % 2 === 0) {
    console.log(w2);
  }
  w2++;
}
 
//
let sumWhile = 0;
let w3 = 1;
while (w3 <= 100) {
  sumWhile += w3;
  w3++;
}
console.log("Sum:", sumWhile);

// 
let w4 = 5;
while (w4 < 50) {
  console.log(w4);
  w4 += 5;
}


//exercise 5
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

