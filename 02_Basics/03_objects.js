//singleton object

//object literal
const person = {
  name: "jasmine",
  "fullName": "Jasmine Kaur",
  age: 25,
  city: "New York",
  email: "jasmine@example.com",
  lastLogin: "2023-06-01T10:30:00Z",
};

console.log(person.name); // Accessing property using dot notation
console.log(person["age"]); // Accessing property using bracket notation
console.log(person["fullName"]); // Accessing property which we use without dot notation because it has space in between the words.


person.greeting = function () {
  console.log("hello Js User!");
};
console.log(person.greeting()); //"()" Accessing method of object

