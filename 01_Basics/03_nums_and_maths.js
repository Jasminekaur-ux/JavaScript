const score = 500
console.log(score)


const balance = new Number(400)
console.log(balance) //this method is used to create a number object.
console.log(typeof balance, balance.toString().length)  //this method is used to convert the number to string and also to get the length of the number.
console.log(balance.toFixed(2)) //this method is used to round the number to the specified number of decimal places.

const hundreds = 10000000000
console.log(hundreds.toLocaleString('en-IN' )) //this method is use to count the numbers of zeros in the number and also to format the number according to the locale.

//++++++++++++++++++++++Maths+++++++++++++++++++++++++++++++++

console.log(Math.random()) //this method is used to generate a random number between 0 and 1.
console.log(Math.random()*10) //this method is used to generate a random number between 0 and 10.
console.log(Math.random()*6) + 1 //this method is used to generate a random number between 1 and 6.


const min = 10
const max = 20

const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min //this method is used to generate a random number between min and max.  
