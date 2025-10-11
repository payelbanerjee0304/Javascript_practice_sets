var randomNumber = Math.trunc(Math.random() * 100);
console.log(randomNumber);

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
