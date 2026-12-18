// ==========================================================
//  events  →  EventEmitter (Node's built-in pub/sub)
// ==========================================================
//  An EventEmitter lets one part of our code say "this just
//  happened", and other parts react to it. Many Node things,
//  like streams and servers, are built on top of it.
//
//  REAL-LIFE EXAMPLE: an office admission desk.
//  When a new student joins, the desk announces it. Then the
//  email team, the WhatsApp team and others do their own work.
//
//  HOW TO READ THIS FILE
//    //  plain comment  →  explains the code just below it.
//    Every comment sits above the line(s) it explains.
//    Sections are numbered 1 to 4, in the order they run.
// ==========================================================



// Import EventEmitter from the built-in events module.
// ("node:" prefix = built-in module)
import { EventEmitter } from "node:events";





// ==========================================================
//  1. Create an emitter  →  our "office"
// ==========================================================
//  An emitter is an object that can announce events and
//  keep a list of listeners who are waiting for them.

// Make a new emitter and call it office.
const office = new EventEmitter();





// ==========================================================
//  2. .on  →  add a listener (run this when event happens)
// ==========================================================
//  .on("eventName", function) means:
//  "when this event happens, run this function".
//  We can add MANY listeners for the same event.
//  They run in the same order in which we added them.

// Listener 1: runs on every "admission". It gets the student object.
office.on("admission", (student) =>
  console.log(`Welcome email sent to ${student.name}`),
);

// Listener 2: also runs on every "admission", after listener 1.
office.on("admission", (student) =>
  console.log(`${student.name} added to the ${student.course} WhatsApp group`),
);





// ==========================================================
//  3. .once  →  a listener that runs only one time
// ==========================================================
//  .once works like .on, but only for the FIRST event.
//  After it runs once, Node removes it automatically.

// Runs only for the first admission, then it is removed.
office.once("admission", () => console.log("First admission of the month!")); // runs one time only





// ==========================================================
//  4. .emit  →  fire the event and pass data
// ==========================================================
//  .emit("eventName", data) means "this just happened".
//  All listeners of that event run, in order.
//  The data we pass goes to each listener as its argument.
//
//  OUTPUT WILL BE:
//    Welcome email sent to Riya
//    Riya added to the MERN WhatsApp group
//    First admission of the month!
//    Welcome email sent to Aman
//    Aman added to the Data Analytics WhatsApp group
//
//  Notice: "First admission" prints only after Riya's two lines,
//  because .once was added last. It does NOT print for Aman,
//  because it was already removed after the first emit.

// First emit: Riya joins. All 3 listeners run.
office.emit("admission", { name: "Riya", course: "MERN" });

// Second emit: Aman joins. Only the 2 .on listeners run.
office.emit("admission", { name: "Aman", course: "Data Analytics" });
