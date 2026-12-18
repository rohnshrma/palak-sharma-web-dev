// 1. const and let (stop using var)
const course = "MERN"; // const: this name will always point to the same value
let seats = 20; // let: the value is allowed to change
seats = seats - 1;

// 2. Arrow functions + default parameters
const finalFee = (base, discount = 0) => base - discount;
finalFee(23000, 8000); // 15000
finalFee(23000); // 23000 (discount defaulted to 0)

// 3. Template literals: backticks + ${} instead of + + +
console.log(`${course} batch: ${seats} seats left`);

// 4. Destructuring: pull values out of objects/arrays into variables
const student = { name: "Aman", city: "Gurugram", marks: [78, 91] };
const { name, city } = student; // name = 'Aman', city = 'Gurugram'
const [maths, english] = student.marks; // maths = 78, english = 91

// 5. Spread (...) copies, rest (...) collects
const moved = { ...student, city: "Delhi" }; // copy of student with city changed
const sum = (...nums) => nums.reduce((total, n) => total + n, 0);
sum(10, 20, 30); // 60

// 6. Optional chaining (?.) and nullish coalescing (??)
const pin = student.address?.pin ?? "not given"; // no crash even though address is missing

// 7. Array helpers you'll use every day
const batch = [
  { name: "Aman", paid: true, fee: 15000 },
  { name: "Riya", paid: false, fee: 15000 },
];
batch.filter((s) => !s.paid).map((s) => s.name); // ['Riya']  (who hasn't paid)
batch.find((s) => s.name === "Riya"); // the Riya object
batch.findIndex((s) => s.name === "Riya"); // 1
batch.some((s) => s.paid); // true (at least one paid)
batch.reduce((total, s) => total + s.fee, 0); // 30000

// 8. Short object syntax
const title = "Data Analytics",
  fee = 15000;
const item = { title, fee }; // same as { title: title, fee: fee }

// 9. Classes
class Course {
  #code = "WG-01"; // # means private: only usable inside the class
  constructor(title, fee) {
    this.title = title;
    this.fee = fee;
  }
  label() {
    return `${this.title} (₹${this.fee.toLocaleString("en-IN")})`;
  }
}
new Course("MERN", 23000).label(); // 'MERN (₹23,000)'

// 10. Numbers you can read
const limit = 10_00_000; // underscores are ignored, it's just 1000000
