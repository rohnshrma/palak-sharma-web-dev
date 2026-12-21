// ==========================================================
//  fs/promises + JSON  →  a JSON file as a tiny database
// ==========================================================
//  Here we store a list of leads inside a file called
//  leads.json. Each run reads the list, adds one lead,
//  and saves the list back. So the data stays even after
//  the program ends.
//
//  This creates a leads.json file in this same folder.
//
//  HOW TO READ THIS FILE
//    //  plain comment  →  explains the code just below it.
//    Every comment sits above the line(s) it explains.
//    Sections are numbered 1 to 4, in the order they run.
// ==========================================================

// Import the promise-based readFile and writeFile from fs.
// ("node:" prefix = built-in module)
import { readFile, writeFile } from "node:fs/promises";

// ==========================================================
//  1. The file name  →  one place to change it
// ==========================================================
//  We keep the name in one variable, so we do not repeat it.

// The file where all our leads will be saved.
const FILE = "leads.json";

// ==========================================================
//  2. loadLeads  →  read the file and give back an array
// ==========================================================
//  A file only holds TEXT. JSON.parse changes that text
//  into real JavaScript data (an array of objects).
//
//  On the very first run, leads.json does not exist yet.
//  Node then throws an error with the code "ENOENT"
//  (Error NO ENTry = no such file). That is not a real problem,
//  it just means "no leads yet", so we return an empty array.

// async function, so we can use "await" inside it.
async function loadLeads() {
  // try  →  run the code. If it fails, jump to catch.
  try {
    // Read the whole file as text. "await" waits until reading is done.
    const text = await readFile(FILE, "utf8");

    console.log("Raw JSON : ", text);

    // JSON.parse: text → array of objects.
    return JSON.parse(text); // text → array of objects

    // catch  →  runs only if something above went wrong.
  } catch (err) {
    // ENOENT = file not found. First run, so no leads yet. Give an empty list.
    if (err.code === "ENOENT") return []; // no file yet = no leads yet

    // Any other error is a real problem (like no permission).
    // We do not hide it. We throw it again so we can see it.
    throw err;
  }
}

// ==========================================================
//  3. saveLeads  →  turn the array into text and save it
// ==========================================================
//  JSON.stringify is the opposite of JSON.parse:
//    JSON.parse      →  text  to  JavaScript data
//    JSON.stringify  →  JavaScript data  to  text
//
//  stringify(leads, null, 2) has 3 arguments:
//    leads  →  the data to convert
//    null   →  no filter (we do not need it here)
//    2      →  indent with 2 spaces, so the file looks neat

// async function, so we can await the file write.
async function saveLeads(leads) {
  // null, 2 = pretty print with 2-space indents, so humans can read the file
  // writeFile replaces the old file content with the new text.
  await writeFile(FILE, JSON.stringify(leads, null, 2));
}

// ==========================================================
//  4. The pattern  →  load, push, save
// ==========================================================
//  Every time we want to change the data, we do 3 steps:
//    1. load  →  read the old list from the file
//    2. push  →  add the new item to the list
//    3. save  →  write the whole list back to the file
//
//  WHY do we use await?
//  Reading and writing files take time. Without await, the
//  next line would run before the file is ready, and we would
//  get a Promise instead of our data.

// Step 1: load the old leads. On the first run this is [].
const leads = await loadLeads();

// Step 2: push (add at the end) one new lead object into the array.
leads.push({
  name: "Karan",
  phone: "98xxxxxx10",
  course: "Data Analytics",

  // Current date and time as a text, like "2026-10-05T10:30:00.000Z".
  at: new Date().toISOString(),
});

// Step 3: save the updated array back into leads.json.
await saveLeads(leads);

// Print how many leads we have now.
// Run the file 3 times and it prints 1, then 2, then 3.
console.log(`Total leads: ${leads.length}`); // run it 3 times → 1, 2, 3
