
(function (message) {
    const superHero = "BATMAN";
    console.log(message, superHero);
    
})("Hello");

(function (message) {
    const superHero = "SUPERMAN";
    console.log(message, superHero);
    
})("Hey");

//! Internally it heeping like that 

(function (exports, require, module, __filename, __dirname) {
    const superHero = "BATMAN";
    console.log("SuperHero : ", superHero);
    console.log(__filename);
    console.log(__dirname);
})();

//todo : You need to pass the Inputs 

(function (exports, require, module, __filename, __dirname){
    const superHero = "SUPERHERO";
    console.log("superHero : ",superHero);
    console.log("__filename : ",__filename);
    console.log("__dirname : ",__dirname);
})(exports, require, module, __filename, __dirname);