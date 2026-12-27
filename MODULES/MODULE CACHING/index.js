//! Importing the Module
const superHero = require("./superHero.js")

console.log("superHero : ",superHero.getName());
superHero.setName("Superman")
console.log("superHero :",superHero.getName());

const newSuperHero = require("./superHero.js")
console.log("newSuperHero : ",newSuperHero.getName());

// Checking Cache
console.log(require.cache);



