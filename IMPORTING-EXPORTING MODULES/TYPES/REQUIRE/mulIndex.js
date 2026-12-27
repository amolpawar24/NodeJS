//! Destructuring the exported object to get the mul function and sayHello function

const {sayHello, mul} = require("../MODULE.EXPORTS/mul")

console.log("mul :", mul(2, 2));

//! Calling the sayHello function from mul.js file
//* It does not return anything because the sayHello function does not have a return statement. It only logs a message to the console. Therefore, when you call sayHello(), it executes the function and logs "Hello From Mul.js" to the console, but since there is no return statement in the sayHello function, it returns undefined by default.
sayHello(); 

//todo: When you call the sayHello function, it executes the function and logs "Hello From Mul.js" to the console, but since there is no return statement in the sayHello function, it returns undefined by default. Therefore, when you log the result of sayHello() to the console, it will show undefined. 
//* It returns undefined because the sayHello function does not return anything, it only logs a message to the console. Therefore, when you call sayHello(), it executes the function and logs "Hello From Mul.js" to the console, but since there is no return statement in the sayHello function, it returns undefined by default. 
console.log("sayHello() :",sayHello());
