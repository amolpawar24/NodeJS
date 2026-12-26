//! Importing the Module
const superHero = require("./superHero")

console.log("superHero : ",superHero.getName());
superHero.setName("Superman")
console.log("superHero :",superHero.getName());

const newSuperHero = require("./superHero")
console.log("newSuperHero : ",newSuperHero.getName());

// Checking Cache
console.log(require.cache);



