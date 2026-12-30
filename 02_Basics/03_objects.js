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

// console.log(person.name); // Accessing property using dot notation
// console.log(person["age"]); // Accessing property using bracket notation
// console.log(person["fullName"]); // Accessing property which we use without dot notation because it has space in between the words.


person.greeting = function () {
  console.log("hello Js User!");
};
//console.log(person.greeting()); //"()" Accessing method of object

 const tinderUser = new Object();
 const tinderuser = {}

 //console.log(tinderuser);

 tinderuser.id = "123abc";
 tinderuser.name = "SAM";
 tinderuser.isLoggedIn = false;
 tinderuser.age = 19;   
// console.log(tinderuser);

 const regularUser = {
    email: "regular@example.com",
    "full name": {
        "first name": "John",
        "last name": "Doe"
    }
}
// console.log(regularUser["full name"]["first name"]); // This method is used to access nested object properties whose keys contain spaces.



const obj1 = {1: "a", 2: "b"};
const obj2 = {3: "a", 4: "b"};
const obj3 = {5: "a", 6: "b"};

const object4 = Object.assign({}, obj1, obj2, obj3);
// console.log(object4);

// lets say i am working in firm and i need to retrive the user data from the database.
// i will use the object destructuring method to get the data from the database.

const user = [
    {
        id: 1,
        email: "user@example.com"
    },
    {
        id: 2,
        email: "g@example.com"
    }
];

// console.log(user[1].email);
// console.log(tinderuser);
// console.log(Object.keys(tinderuser)); // This method is used to get the keys of the object.




// Object destructuring


const course ={
    coursename: "javascript",
    price: 999,
    courseInstructor: "jasmine",
    courseDuration: "3 months"
}
const {courseInstructor} = course; // This method is used to get the value of the property from the object.
console.log([courseInstructor]); // This method is used to get the value of the property from the object.
// ("[]") ye square bracket destructuring karne ke liye use hota hai ki ye ek array hai.
