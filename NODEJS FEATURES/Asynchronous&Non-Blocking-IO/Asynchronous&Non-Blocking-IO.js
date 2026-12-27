//! Asynchronous and Non-Blocking I/O
//* NodeJs uses a Non-Blocking, Event Driven Architecture.

const { log } = require("node:console");


//! Synchronous Programming
     console.log("A");
     console.log("B");
     console.log("C");

//! Asynchronous Programming
    console.log("Start");

    setTimeout(() =>{
        console.log("Task Done");
    },0);

    console.log("End");
    
    