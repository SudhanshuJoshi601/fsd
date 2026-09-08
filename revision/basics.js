//console.log("Hello World");

//synchronous
/*console.log("Start")

for(i=0; i<5; i++){
    console.log("Iteration:", i);
}

console.log("End")

//asynchronous
console.log("Start asynchronous")

setTimeout(() => {
    console.log("Inside setTimeout");
}, 2000);

console.log("End asynchronous")*/

//EXecution Order
console.log("Synchronous code execution starts");

Promise.resolve().then(() => {
    console.log("Microtask Queue");
});

setTimeout(() => {
    console.log("Macrotask Queue");
}, 2000);

import { calculate_area } from './common.js';