// ==========================================================
//  fs/promises + path  →  folders, files and file paths
// ==========================================================
//  Here we create nested folders, write files, list them,
//  filter them, delete them, and then learn the `path` module.
//  We use the promise version of fs, so we can use `await`.
//
//  HOW TO READ THIS FILE
//    //  plain comment  →  explains the code just below it.
//    Every comment sits above the line(s) it explains.
//    Sections are numbered 1 to 7, in the order they run.
// ==========================================================



// Import the promise-based helpers from the built-in fs module.
// ("node:" prefix = built-in module)
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";

// Import the built-in path module. We use it in sections 5 and 7.
import path from "node:path";





// ==========================================================
//  1. mkdir with { recursive: true }  →  make nested folders
// ==========================================================
//  Normal mkdir creates only ONE folder level.
//  With recursive: true, Node creates every missing folder in
//  the path in one go. No error if they already exist.

// "await" waits until the folders are created.
// This makes uploads, then 2026 inside it, then october inside that.
await mkdir("uploads/2026/october", { recursive: true });





// ==========================================================
//  2. writeFile  →  create files inside that folder
// ==========================================================
//  writeFile(path, content) creates the file and puts the
//  content inside. If the file already exists, it is replaced.

// Create a.txt inside the october folder, with the text "one".
await writeFile("uploads/2026/october/a.txt", "one");

// Create b.csv in the same folder, with the text "two".
await writeFile("uploads/2026/october/b.csv", "two");





// ==========================================================
//  3. readdir  →  list what is inside a folder
// ==========================================================
//  readdir returns an ARRAY of names (files and folders).
//  It gives only names, not full paths.

// names = [ 'a.txt', 'b.csv' ]
const names = await readdir("uploads/2026/october");

// Print the array of names.
console.log(names);





// ==========================================================
//  4. readdir with { withFileTypes: true }  →  Dirent objects
// ==========================================================
//  Now each item is a Dirent object, not a plain string.
//  entry.name          →  the file or folder name
//  entry.isDirectory() →  true if it is a folder, else false

// Same folder, but this time we get Dirent objects.
const entries = await readdir("uploads/2026/october", { withFileTypes: true });

// Loop over every entry, one by one.
for (const entry of entries) {

  // Ternary:  condition ? valueIfTrue : valueIfFalse
  // If it is a folder print "Folder", otherwise print "File".
  console.log(entry.name, entry.isDirectory() ? "Folder" : "File");
}





// ==========================================================
//  5. Filter by extension  →  path.extname + Array.filter
// ==========================================================
//  path.extname("b.csv") gives ".csv" (the dot is included).
//  filter keeps only the items for which our function is true.

// Keep only the names whose extension is exactly ".csv".
// csvs = [ 'b.csv' ]
const csvs = names.filter((n) => path.extname(n) === ".csv");

// Print the filtered array.
console.log(csvs);





// ==========================================================
//  6. rm with { recursive: true, force: true }  →  delete
// ==========================================================
//  recursive: true  →  delete the folder AND everything inside.
//  force: true      →  no error if the folder is missing.
//  WARNING: this delete is permanent. No recycle bin. Be careful!

// Delete the uploads folder with all its files and subfolders.
await rm("uploads", { recursive: true, force: true });





// ==========================================================
//  7. The `path` module  →  work with file paths safely
// ==========================================================
//  WHY use path and not join strings by hand?
//  Windows paths use  \  and Mac / Linux paths use  /
//  The path module picks the right one for our computer.
//
//  IMPORTANT: the path.xyz(...) lines below only COMPUTE a value.
//  They do not print anything. To see the result, wrap the
//  call in console.log(...). The comments on the right show
//  what each line would give.

// A sample file path to practise with.
const file = "/home/rohan/projects/app/data/students.json";

// basename  →  the last part of the path (file name with extension).
path.basename(file); // 'students.json'

// basename with 2nd argument  →  the same, but with that ending removed.
path.basename(file, ".json"); // 'students'

// extname  →  only the extension, with the dot.
path.extname(file); // '.json'

// dirname  →  the folder part, i.e. everything except the file name.
path.dirname(file); // '/home/rohan/projects/app/data'

// parse  →  breaks the path into an object, all pieces at once.
path.parse(file); // { root, dir, base, ext, name }

// join  →  joins pieces using the correct slash for our system.
// ".." means go up one level, so "users" is cancelled out.
// join also fixes extra or missing slashes for us.
path.join("data", "users", "..", "students.json"); // 'data/students.json'

// resolve  →  makes a full (absolute) path.
// It starts from the folder where the terminal is running (cwd).
path.resolve("data"); // full absolute path from where the terminal is

// sep  →  the slash character used by our operating system.
path.sep; // '/' on Mac/Linux, '\\' on Windows
