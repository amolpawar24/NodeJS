//! Destructuring the module

const math = require("../MODULE.EXPORTS/module.exportMultipleAsObject")

//* destructuring the module to directly access the add and sub functions 
const {add, sub} = math;

console.log(add(2, 5));
console.log(sub(5, 2))