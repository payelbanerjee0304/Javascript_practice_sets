let arr = [1, 2, 3, 4];
let str = arr.toString();
console.log(str);
let newa = "-";
// console.log(arr.join(newa));

let num = [1, 2, 3, 4, 5, 6, 7, 8, 9];
delete num[0];
console.log(num);

let newArr = [32, 54, 21, 7, 90, 34, 56];
let compare = (a, b) => {
  return a - b;
};
newArr.sort(compare);
// newArr.sort();
console.log(newArr);
console.log(newArr.reverse());


//array.from
let arr2 = Array.from('Payel');
console.log(arr2);

for (let i of num) {
  console.log(i);
}