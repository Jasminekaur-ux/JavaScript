// Understanding Data Types in JavaScript

let name = "jasmine";
let age = 19;
let isloggedIn = true;
let state;

// string= Anything which is wrapped in quotes is a string.
// bollen= true or false or 1 or 0 or yes or no
// null= undefined or empty value

console.log(state); // undefined
console.log(typeof age);

// mdn pre fix and post fix

let x = 3;
const y = x++; // post fix
console.log(x); // 4
console.log(y); // 3

a = 3;
b = ++a; // pre fix
console.log(a); // 4
console.log(b); // 4

// Premitive data type

// basically there are 7 type of premetive data
// string, number, boolean, null, undefined, symbol, Bigint

const score = 66; //number
const scorevalue = 66.8; // number

const isloggeedIn = true; // boolean
const isloggeedOut = false; // boolean

const temperature = null;
let userEmail; // undefined

console.log(userEmail); // undefined

// non-premitive data type

// non-premitive data type are objects, arrays, functions

const hero = { hero1: "jasmine", hero2: "Thor" };
console.log(hero)

let myobject = {
  name: "jasmine",
  age: 19,
  isloggedIn: true,
};

const myfunction = function () {
  console.log("Hello, World!");
};
