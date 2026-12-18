// ==========================================================
//  fs MODULE  →  File System operations in Node.js
// ==========================================================
//  The `fs` module lets Node read, write, copy, rename and
//  delete files on our computer. (Browser JS cannot do this.)
//
//  HOW TO READ THIS FILE
//    //  plain comment  →  explains code that actually RUNS
//    // 👉 comment      →  explains a runnable example that is
//                          switched OFF (commented out).
//                          Remove the "// " to try it yourself.
// ==========================================================





// ==========================================================
//  1. readFileSync  →  synchronous (blocking) read
// ==========================================================
//  "Sync" means Node waits here until the file is fully read.
//  Nothing else can run meanwhile, so the event loop is blocked.
//  Okay for small scripts, bad for servers.

// 👉 Import the sync version of readFile from the built-in "fs" module.
//    ("node:" prefix = built-in module)
// import { readFileSync } from "node:fs";

// 👉 Read script.js. "utf8" gives us a normal string.
//    (Without it we get a Buffer, i.e. raw bytes.)
// const a = readFileSync("script.js", "utf8");

// 👉 .length of the string = number of characters in the file.
// console.log("Sync read : ", a.length, "characters");

// 👉 Print the full content, if we want to see it.
// // console.log(a);





// ==========================================================
//  2. readFile with a callback  →  non-blocking (old style)
// ==========================================================
//  Node reads the file in the background and calls our function
//  when it is done.
//  The callback is "error-first": 1st argument = err, 2nd = data.

// 👉 Rename readFile to readFileCb, so it does not clash with
//    the promise version used further below.
// import { readFile as readFileCb } from "node:fs";

// 👉 Arguments: file name, encoding, callback function.
// readFileCb("info.js", "utf8", (err, data) => {

// 👉 If there is an error (e.g. file missing), print the message
//    and return, so the next line does not run.
//   if (err) return console.error("Failed :", err.message);

// 👉 No error, so data = file content as a string.
//   console.log("Callback read", data.length, "\n", data);
// });





// ==========================================================
//  3. fs/promises readFile + await  →  modern way
// ==========================================================
//  It returns a Promise, so we can use await instead of callbacks.
//  Top-level await works here only because package.json has
//  "type": "module" (ES modules).

// 👉 Import the promise-based readFile.
// import { readFile } from "node:fs/promises";

// 👉 await pauses only this code (not the whole program)
//    until the file is read.
// const c = await readFile("modern.js", "utf8");

// 👉 Print length and content.
// console.log("Promise read", c.length, "\n", c);





// ==========================================================
//  NOTE  →  imports are "hoisted" in ES modules
// ==========================================================
//  Node processes ALL imports first, wherever they are written.
//  So the import below (and the second import block, in the
//  middle of this file) works fine.
//  Good practice: still keep imports at the top.

// Import the three promise-based functions used in this first half.
import { readFile, writeFile, appendFile } from "node:fs/promises";





// ==========================================================
//  4. try / catch  and the ENOENT error code
// ==========================================================
//  Reading a missing file throws an error.
//  err.code === "ENOENT" means "Error NO ENTry" = the file or
//  folder does not exist.
//  We handle that one politely, and re-throw any other error so
//  that real problems are not hidden.

// 👉 try block = code that may fail.
// try {

// 👉 Read hello.txt as text (utf8).
//   const text = await readFile("hello.txt", "utf8");
//   console.log(text);

// 👉 split on "\n" gives an array of lines, so its length = number of lines.
//   console.log("Lines:", text.split("\n").length);

// 👉 catch block runs only if the try block threw an error.
// } catch (err) {

// 👉 File does not exist, so show a friendly message.
//   if (err.code === "ENOENT") console.log("file not found.");

// 👉 Any other error (permission etc.): throw again, so we notice it.
//   else throw err;
// }





// ==========================================================
//  5. writeFile  →  overwrite / create
// ==========================================================
//  If the file exists, its old content is fully replaced.
//  If it does not exist, it is created.

// 👉 \n means new line. Old content of hello.txt is gone after this.
// await writeFile("hello.txt", "bye bye\nworld\nit was\njohn doe");





// ==========================================================
//  6. appendFile  →  add at the end
// ==========================================================
//  Does not erase old content, only adds new text at the end.
//  Creates the file if it is missing.
//  It does NOT add a new line on its own. Put \n yourself.

// 👉 Adds "good night" at the end.
//    "sleep well." comes after \n, so it is on a new line.
// await appendFile("./hello.txt", "good night\nsleep well.");

// 👉 No \n at the start, so this text sticks to the end of the
//    previous line. The template literal puts in the current date-time.
// await appendFile("./hello.txt", `Saved at ${new Date().toLocaleString()}`);

// 👉 Same try/catch read as in concept 4,
//    to check how the file looks after write + append.
// try {
//   const text = await readFile("hello.txt", "utf8");
//   console.log(text);
//   console.log("Lines:", text.split("\n").length);
// } catch (err) {
//   if (err.code === "ENOENT") console.log("file not found.");
//   else throw err;
// }





// ==========================================================
//  7. A small log() helper using appendFile
// ==========================================================
//  Every call adds one line to app.log, with an ISO timestamp:
//      [2025-01-01T10:30:00.000Z] server started
//  (ISO format is standard and easy to sort.)

// Arrow function: takes a message and returns the promise from
// appendFile, so we can await it.
const log = (msg) =>

  // toISOString() = current time in ISO format.
  // \n ends the line, so the next log starts fresh.
  appendFile("app.log", `[${new Date().toISOString()}] ${msg}\n`);


// await, so each line is written before moving ahead (order stays correct).
await log("server started");
await log("new enquiry received");


// Just a signal in the terminal that the logging part is over.
console.log("Done");





// ==========================================================
//  SECOND HALF  →  needs message.txt
// ==========================================================
//  IMPORTANT: create a file named message.txt in this folder first.
//  If it does not exist, stat() below throws ENOENT and the script
//  crashes (copyFile fails too).

// NOTE: this import is in the middle of the file, but imports are
// hoisted (see the NOTE above), so it still works.
//   stat     = file details       rename = rename / move
//   copyFile = copy               unlink = delete
//   access   = check permission / existence
import { stat, rename, copyFile, unlink, access } from "node:fs/promises";

// existsSync is the synchronous check.
// It lives in the normal "node:fs", not in fs/promises.
import { existsSync } from "node:fs";





// ==========================================================
//  8. existsSync  vs  access()
// ==========================================================
//  existsSync returns true / false directly.
//  (Blocking, but fine for quick scripts.)
//  access() is the promise way: it resolves if the file is there
//  and throws if it is not.

// Sync check: prints true or false.
console.log(existsSync("message.txt")); // true / false


// Promise way: access() throws if the file is missing.
try {

  // If the file is missing, this line throws and we jump to catch.
  await access("message.txt");
  console.log("found");

  // catch without (err) is allowed. We don't need error details here.
} catch {
  console.log("missing");
}





// ==========================================================
//  9. stat()  →  details (metadata) about a file
// ==========================================================
//  stat() tells us ABOUT the file (size, type, dates),
//  not what is inside it.

// Returns a Stats object. Throws ENOENT if message.txt is missing.
const info = await stat("message.txt");


// Size of the file in bytes.
console.log(info.size, "bytes");


// isFile() is true for files, isDirectory() is true for folders.
console.log(info.isFile(), info.isDirectory()); // true false


// mtime = modified time, i.e. when the content was last changed.
console.log("Last changed:", info.mtime);





// ==========================================================
//  10. copyFile, rename and unlink
// ==========================================================
//  copyFile = duplicate a file.
//  rename   = change the name (or move it to another path).
//  unlink   = delete permanently. No recycle bin, so be careful!

// Arguments: source, destination. message.txt stays as it is.
await copyFile("message.txt", "message-backup.txt"); // make a copy


// Same folder + new name = rename. Different folder = move.
await rename("message-backup.txt", "old-message.txt"); // rename (also MOVES files)


// Removes the file we just created, so the folder is clean again.
await unlink("old-message.txt"); // delete. Gone for good.
