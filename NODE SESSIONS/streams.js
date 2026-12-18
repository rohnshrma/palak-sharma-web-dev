// ==========================================================
//  streams  →  handle big files piece by piece
// ==========================================================
//  WHY streams?
//  Imagine a file with millions of rows. If we read it all at
//  once, it fills our memory (RAM) and the program can crash.
//  A stream reads the file in small CHUNKS (pieces). We handle
//  one chunk at a time, so memory use stays small.
//
//  Here we make a big CSV file, compress it with gzip, and then
//  read it line by line.
//
//  This creates students.csv and students.csv.gz in this folder.
//
//  HOW TO READ THIS FILE
//    //  plain comment  →  explains the code just below it.
//    Every comment sits above the line(s) it explains.
//    Sections are numbered 1 to 3, in the order they run.
// ==========================================================



// Import the stream versions of read and write for files.
// ("node:" prefix = built-in module)
import { createReadStream, createWriteStream } from "node:fs";

// Import the promise version of writeFile, to save the CSV at once.
import { writeFile } from "node:fs/promises";

// pipeline joins streams together and gives us a promise (so we can await).
import { pipeline } from "node:stream/promises";

// createGzip makes a stream that compresses data (like making a zip).
import { createGzip } from "node:zlib";

// createInterface lets us read a stream one LINE at a time.
import { createInterface } from "node:readline";





// ==========================================================
//  1. Make a sample CSV file with 100,000 rows
// ==========================================================
//  We need a big file to practise on, so we build one.
//  CSV = Comma Separated Values. One row per line.
//  Rows are first collected in an array, then joined into text.

// The first row of a CSV is the header (column names).
const rows = ["name,course,fee"];

// Loop from 1 to 100,000.
// In 100_000 the underscore is only for easy reading. Value is 100000.
for (let i = 1; i <= 100_000; i++)

  // Add one row per student.
  // Ternary:  condition ? valueIfTrue : valueIfFalse
  // i % 2 is the remainder after dividing by 2: it is 1 (true) for odd
  // numbers and 0 (false) for even. So the course alternates:
  // odd → "MERN", even → "Data Analytics".
  rows.push(`Student ${i},${i % 2 ? "MERN" : "Data Analytics"},15000`);

// join("\n") joins all rows into one text, with a new line between them.
// Then writeFile saves that text as students.csv.
await writeFile("students.csv", rows.join("\n"));





// ==========================================================
//  2. pipeline  →  copy + compress, piece by piece
// ==========================================================
//  Think of a water system:
//    tap     →  where data comes from  (read stream)
//    filter  →  changes the data       (gzip compresses it)
//    bucket  →  where data ends up     (write stream)
//
//  pipeline() connects these pipes together for us.
//  It also handles errors, and if anything fails it cleans up
//  (closes) all the streams. So we do not leak open files.
//  The whole file is never loaded in memory at once.

// "await" waits until the whole pipeline is finished.
await pipeline(

  // Tap: read students.csv in small chunks.
  createReadStream("students.csv"), // tap

  // Filter: compress each chunk with gzip.
  createGzip(), // filter (compress)

  // Bucket: write the compressed chunks to students.csv.gz.
  createWriteStream("students.csv.gz"), // bucket
);

// This prints only after the pipeline has finished successfully.
console.log("Compressed!");





// ==========================================================
//  3. readline  →  read a big file line by line
// ==========================================================
//  createInterface wraps a stream and gives us one line at a
//  time, without loading the full file into memory.
//
//  crlfDelay: Infinity  →  Windows files end lines with \r\n.
//  This setting tells Node to treat \r\n as ONE line break,
//  not two. So we never get a wrong empty line.
//
//  for await...of  →  a loop that waits for each line to
//  arrive, then runs the code for it, then waits for the next.

// Create a line reader on top of a read stream of our CSV.
const lines = createInterface({

  // The stream we want to read lines from.
  input: createReadStream("students.csv"),

  // Treat \r\n (Windows line ending) as a single line break.
  crlfDelay: Infinity,
});

// A counter for MERN students. It starts at 0.
let mern = 0;

// Take the lines one by one, as they arrive.
for await (const line of lines) {

  // for await = wait for each line as it arrives
  // If this line contains ",MERN," then add 1 to the counter.
  if (line.includes(",MERN,")) mern++;
}

// Odd numbers from 1 to 100,000 are MERN, so half of them: 50000.
console.log("MERN students:", mern); // 50000
