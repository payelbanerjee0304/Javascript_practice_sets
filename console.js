console.log("log");
console.info("info");
console.warn("warn");
console.error("error");
console.assert(2 > 233);
console.assert(2 < 233);
console.time("forLoop");
for (let index = 0; index < 5; index++) {
  console.log("hello");
}
console.timeEnd("forLoop");

console.time("whileLoop");
let i;
while (i < 5) {
  console.log("hello");
  i++;
}
console.timeEnd("whileLoop");
// console.clear();
let obj = { a: 3, b: 2, c: 1 };
console.table(obj);
