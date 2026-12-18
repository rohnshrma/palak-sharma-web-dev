// CONCEPT: Node supports two module systems.
// 1) CommonJS (old): require() / module.exports. Works by default when there is no "type" in package.json.
// 2) ES Modules (modern): import / export. Needs "type": "module" in package.json (or .mjs file extension).
// Here package.json has "type": "module", so require() will NOT work, only import.

// -- common js
// 👉 CommonJS way of importing; commented out because it fails in an ES module ("require is not defined")

// const { calcBmi, pi } = require("./calculators.js");

// es module
// ES module way: named imports of calcBmi and pi from calculators.js (file extension .js is compulsory in ESM)
import { calcBmi, pi } from "./calculators.js";

// simple string variable
const name = "webigeeks";
// template literal: ${name} gets replaced by the variable's value
console.log(`Hello from ${name}!`);
// basically a quick arithmetic check; prints "2 + 3 =  5"
console.log("2 + 3 = ", 2 + 3);

// calling the imported function: weight 100 kg, height 1.8 m, prints the BMI
console.log(calcBmi(100, 1.8));
// printing the imported constant
console.log(pi);

// 👉 __dirname is a CommonJS-only variable; in ES modules it is not available (ReferenceError if uncommented)
// (in ESM we use import.meta.url / import.meta.dirname instead)
// console.log(__dirname);
