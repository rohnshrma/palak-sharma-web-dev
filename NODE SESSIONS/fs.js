// =====================================================================
// CONCEPT: Node `fs` module = File System. It lets Node read, write, copy,
// rename and delete files on our computer (browser JS cannot do this).
// Style used here: "// 👉" = explanation for commented-out code (we run it by uncommenting),
// plain "//" = explanation for code that actually runs.
// =====================================================================

// ---------------------------------------------------------------------
// CONCEPT 1: readFileSync (synchronous / blocking read)
// Sync means Node waits here until the file is fully read. Nothing else can run
// meanwhile, so the event loop is blocked. Okay for small scripts, bad for servers.
// ---------------------------------------------------------------------
// 👉 import the sync version of readFile from the built-in "fs" module ("node:" prefix = built-in)
// import { readFileSync } from "node:fs";
// 👉 read script.js; "utf8" tells Node to give us a normal string (without it we get a Buffer, i.e. raw bytes)
// const a = readFileSync("script.js", "utf8");
// 👉 .length of the string = number of characters in the file
// console.log("Sync read : ", a.length, "characters");
// 👉 print the full content if we want to see it
// // console.log(a);

// ---------------------------------------------------------------------
// CONCEPT 2: Callback-based readFile (non-blocking, old style)
// Node reads the file in the background and calls our function when done.
// Callback is "error-first": first argument is err, second is data.
// ---------------------------------------------------------------------
// 👉 we rename readFile to readFileCb so that its name does not clash with the promise version below
// import { readFile as readFileCb } from "node:fs";

// 👉 args: file name, encoding, callback function
// readFileCb("info.js", "utf8", (err, data) => {
// 👉 if there is an error (e.g. file missing), print the message and return so the next line does not run
//   if (err) return console.error("Failed :", err.message);
// 👉 no error, so data is the file content as a string
//   console.log("Callback read", data.length, "\n", data);
// });

// ---------------------------------------------------------------------
// CONCEPT 3: fs/promises readFile + await (modern way)
// Returns a Promise, so we can use await instead of callbacks. Top-level await
// works here only because package.json has "type": "module" (ES modules).
// ---------------------------------------------------------------------
// 👉 import the promise-based readFile from "node:fs/promises"
// import { readFile } from "node:fs/promises";

// 👉 await pauses only this code (not the whole program) until the file is read
// const c = await readFile("modern.js", "utf8");
// 👉 print length and content
// console.log("Promise read", c.length, "\n", c);

// NOTE: In ES modules all imports are "hoisted", meaning Node processes every import
// first, wherever it is written in the file. So the import below (and the second import
// block further down, in the middle of the file) works fine. Good practice is still to keep imports at the top.
// import the three promise-based functions we use in this first half
import { readFile, writeFile, appendFile } from "node:fs/promises";

// ---------------------------------------------------------------------
// CONCEPT 4: try / catch and the ENOENT error code
// Reading a missing file throws an error. err.code === "ENOENT" means
// "Error NO ENTry" = file or folder does not exist. We handle that one politely
// and re-throw any other error so real problems are not hidden.
// ---------------------------------------------------------------------
// 👉 try block: code that may fail
// try {
// 👉 read hello.txt as text (utf8)
//   const text = await readFile("hello.txt", "utf8");
//   console.log(text);
// 👉 split on "\n" gives an array of lines, so its length = number of lines
//   console.log("Lines:", text.split("\n").length);
// 👉 catch block runs only if the try block threw an error
// } catch (err) {
// 👉 file does not exist, so show a friendly message
//   if (err.code === "ENOENT") console.log("file not found.");
// 👉 any other error (permission etc.), throw again so we notice it
//   else throw err;
// }

// ---------------------------------------------------------------------
// CONCEPT 5: writeFile (overwrite / create)
// If the file exists, its old content is fully replaced. If not, it is created.
// ---------------------------------------------------------------------
// overwrite / replace
// 👉 \n means new line; old content of hello.txt is gone after this
// await writeFile("hello.txt", "bye bye\nworld\nit was\njohn doe");

// ---------------------------------------------------------------------
// CONCEPT 6: appendFile (add at the end)
// Does not erase old content; adds new text at the end. Creates the file if missing.
// It does NOT add a new line on its own, so put \n yourself if you want a new line.
// ---------------------------------------------------------------------
// 👉 adds "good night" at the end; note "sleep well." comes after \n so it is on a new line
// await appendFile("./hello.txt", "good night\nsleep well.");
// 👉 no \n at the start, so this text sticks to the previous line's end; template literal puts the current date-time
// await appendFile("./hello.txt", `Saved at ${new Date().toLocaleString()}`);

// 👉 same try/catch read as above, to check what the file looks like after write + append
// try {
//   const text = await readFile("hello.txt", "utf8");
//   console.log(text);
//   console.log("Lines:", text.split("\n").length);
// } catch (err) {
//   if (err.code === "ENOENT") console.log("file not found.");
//   else throw err;
// }

// ---------------------------------------------------------------------
// CONCEPT 7: A small log() helper using appendFile
// Every call adds one line to app.log with an ISO timestamp, e.g.
// [2025-01-01T10:30:00.000Z] server started   (ISO format is standard and easy to sort)
// ---------------------------------------------------------------------
// arrow function: takes a message, returns the promise from appendFile (so we can await it)
const log = (msg) =>
  // new Date().toISOString() = current time in ISO format; \n ends the line so next log starts fresh
  appendFile("app.log", `[${new Date().toISOString()}] ${msg}\n`);

// await so that each line is written before moving ahead (order stays correct)
await log("server started");
await log("new enquiry received");

// just a signal in the terminal that the logging part is over
console.log("Done");

// ---------------------------------------------------------------------
// SECOND HALF: expects a file named message.txt in this folder.
// If it does not exist, stat() below throws ENOENT and the script crashes
// (copyFile too). So create message.txt first.
// ---------------------------------------------------------------------
// NOTE: this import is in the middle of the file, but imports are hoisted so it still works.
// stat = file details, rename = rename/move, copyFile = copy, unlink = delete, access = check permission/existence
import { stat, rename, copyFile, unlink, access } from "node:fs/promises";
// existsSync is the synchronous check; it lives in the normal "node:fs", not in fs/promises
import { existsSync } from "node:fs";

// ---------------------------------------------------------------------
// CONCEPT 8: existsSync vs access()
// existsSync returns true/false directly (blocking, fine for quick scripts).
// access() is the promise way: it resolves if the file is there and throws if not.
// ---------------------------------------------------------------------
// Does it exist? (sync check is fine for quick scripts)
// prints true or false
console.log(existsSync("message.txt")); // true / false

// Promise way to check: access() throws if the file is missing
try {
  // if the file is missing, this line throws and we jump to catch
  await access("message.txt");
  console.log("found");
  // catch without (err) is allowed; we don't need the error details here
} catch {
  console.log("missing");
}

// ---------------------------------------------------------------------
// CONCEPT 9: stat() = metadata about a file (not its content)
// ---------------------------------------------------------------------
// Details about a file
// returns a Stats object; throws ENOENT if message.txt is missing
const info = await stat("message.txt");
// size of the file in bytes
console.log(info.size, "bytes");
// isFile() true for files, isDirectory() true for folders
console.log(info.isFile(), info.isDirectory()); // true false
// mtime = modified time, i.e. when the file content was last changed
console.log("Last changed:", info.mtime);

// ---------------------------------------------------------------------
// CONCEPT 10: copyFile, rename and unlink
// copyFile duplicates a file; rename changes the name (or moves it to another path);
// unlink deletes permanently (no recycle bin, so be careful!).
// ---------------------------------------------------------------------
// args: source, destination; message.txt stays as it is
await copyFile("message.txt", "message-backup.txt"); // make a copy
// same folder + new name = rename; different folder = move
await rename("message-backup.txt", "old-message.txt"); // rename (also used to MOVE files)
// removes the file we just created, so the folder is clean again
await unlink("old-message.txt"); // delete. No recycle bin, gone for good.
