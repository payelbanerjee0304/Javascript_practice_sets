var randomNumber = Math.trunc(Math.random() * 100);
console.log(randomNumber);
<<<<<<< HEAD

=======
<<<<<<< HEAD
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
=======
>>>>>>> e66a28be30ff5d20756094cd85ba0c633262228a
// var randomNumber = 10;

// let storedVariable = randomNumber;
// do {
//     var randomNumber = Math.trunc(Math.random() * 100);
//     // console.log(Math.trunc(randomNumber * 100));
//     var i = Number.parseInt(prompt("Enter your guess"));
//     console.log(i);
// } while (i > randomNumber);
// console.log(`Congratualations! ${i}- you guess the correct one.`);
do {
    var i = Number.parseInt(prompt("Enter your guess"));
    console.log(i);
    if (i > randomNumber) {
        console.log("You guess greater than right number");
    } else {
        console.log('You guess lesser than right number');
    }
} while (i != randomNumber);
console.log(`Congratualations! ${i}- you guess the correct one.`);
<<<<<<< HEAD
=======
>>>>>>> fce24534d53c6ff461dd74293774b0474255b72f
>>>>>>> e66a28be30ff5d20756094cd85ba0c633262228a
