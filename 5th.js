let arr = [1, 2, 3, 4];
let str = arr.toString();
// console.log(str);
let newa = "-";
// console.log(arr.join(newa));

let num = [1, 2, 3, 4, 5, 6, 7, 8, 9];
delete num[0];
// console.log(num);

let newArr = [32, 54, 21, 7, 90, 34, 56];
let compare = (a, b) => {
  return a - b;
};
newArr.sort(compare);
// newArr.sort();
// console.log(newArr);
// console.log(newArr.reverse());


//array.from
let arr2 = Array.from('Payel');
// console.log(arr2);

let arr3 = [3, 5, 32, 78, 89, 56, 67];

for (let item of arr3) {
  // console.log(item);
}
for (let i in arr3) {
  // console.log(i);
}


//MAP method
let arr4 = [23, 56, 89];
arr4.forEach((el) => {
  // console.log(el);
})

let mapArr4 = arr4.map((el) => {
  return el*2;
})
// console.log(mapArr4); //[46, 112, 178]

//Filter method
let arr5 = [1, 7, 9, 4, 3, 8];
let newArr5 = arr5.filter((val) => {
  return val % 2 === 0;
})
// console.log(newArr5); //[4, 8]

//Reduce method
let arr6 = [1, 2, 3, 4, 5, 4, 3, 2, 1];

let reduceVal = arr6.reduce((res, cur) => {
  return res + cur;
});
console.log(reduceVal);