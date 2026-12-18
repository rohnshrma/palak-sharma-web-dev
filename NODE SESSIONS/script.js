// ==========================================================
//  script.js  →  Module systems in Node.js
// ==========================================================
//  HOW TO READ THIS FILE
//    //  plain comment  →  explains code that actually RUNS
//    // 👉 comment      →  explains a runnable example that is
//                          switched OFF (commented out).
// ==========================================================





// ==========================================================
//  1. Two module systems in Node
// ==========================================================
//  1) CommonJS (old)   →  require() / module.exports
//     Works by default when package.json has no "type".
//
//  2) ES Modules (modern)  →  import / export
//     Needs "type": "module" in package.json
//     (or the .mjs file extension).
//
//  Here package.json has "type": "module",
//  so require() will NOT work. Only import works.





// ==========================================================
//  2. Importing  →  CommonJS vs ES Module
// ==========================================================

// -- common js
// 👉 CommonJS way of importing.
//    Commented out because it fails in an ES module
//    ("require is not defined").

// const { calcBmi, pi } = require("./calculators.js");


// es module
// ES module way: named imports of calcBmi and pi from calculators.js.
// (The file extension .js is compulsory in ESM.)
import { calcBmi, pi } from "./calculators.js";





// ==========================================================
//  3. Using variables and the imported values
// ==========================================================

// Simple string variable.
const name = "webigeeks";


// Template literal: ${name} gets replaced by the variable's value.
console.log(`Hello from ${name}!`);


// Basically a quick arithmetic check. Prints "2 + 3 =  5".
console.log("2 + 3 = ", 2 + 3);


// Calling the imported function: weight 100 kg, height 1.8 m.
// Prints the BMI.
console.log(calcBmi(100, 1.8));


// Printing the imported constant.
console.log(pi);





// ==========================================================
//  4. __dirname  →  CommonJS only
// ==========================================================
//  __dirname is not available in ES modules.
//  (In ESM we use import.meta.url / import.meta.dirname instead.)

// 👉 Uncommenting this gives a ReferenceError in an ES module.
// console.log(__dirname);
