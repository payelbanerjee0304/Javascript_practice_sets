var randomNumber = Math.trunc(Math.random() * 100);
console.log(randomNumber);
var chances = 0;
do {
  var i = Number.parseInt(prompt("Enter your guess"));
  console.log(i);
  if (i > randomNumber) {
    console.log("Your guess is greater than right number");
  } else {
    console.log("Your guess lesser than right number");
  }
  chances++;
} while (i != randomNumber);
console.log(
  `Congratualations! you guess the correct number ${i} on your ${chances} attempt`
);
