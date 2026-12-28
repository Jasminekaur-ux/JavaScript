 const accountID = 123456789; 
let accountName = "Mathew paul";
 var accountBalance = 1000.50;
 city = "Ponda";


// accountID = 987654321; // This will throw an error because accountID is a constant and cannot be reassigned.


accountName = "John Doe";
 accountBalance = 2000.75;
 city = "Panaji";
 
 console.log(accountID);
 
 
 
//  console.log([accountName, accountBalance, city]);

//  In line 12 we can see that we are printing multiple variable using [] bracket.
// or
//  we can also get the data in tabular format using copnsole.table() method.

console.table([accountID, accountName, accountBalance, city]);