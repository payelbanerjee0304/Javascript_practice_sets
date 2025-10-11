let b = document.body;
console.log(b.firstChild);
console.log(b.firstElementChild);

//tables
let t = document.body.firstElementChild.firstElementChild;
console.log(t);//table.table
console.log(t.rows); //HTMLCollection(4) [tr, tr, tr, tr]
console.log(t.caption);//null
console.log(t.tHead.firstElementChild); //tr
console.log(t.tFoot);//null
console.log(t.tBodies); //HTMLCollection [tbody]
console.log(t.rows[1].rowIndex); //1