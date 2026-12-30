const myArr = [1, 2, 3, 4, 5];
const myArr2 = new Array(6, 7, 8, 9, 10);

// console.log(myArr);
// console.log(myArr2);


myArr.push(5);
myArr2.push(10);
myArr.pop();
myArr2.pop();

// console.log(myArr.push(2));
// console.log(myArr2.push(6));
// console.log(myArr);
// console.log(myArr2);  

// Slice and Splice

console.log("A", myArr);

const myn1 = myArr.slice(1, 3); 
console.log(myn1);
console.log("B", myArr);

const myn2 = myArr.splice(1, 3);
console.log(myn2);

console.log("C", myArr);
 