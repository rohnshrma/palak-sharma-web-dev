// Usage:  node notes.js add Revise fs module
//         node notes.js list
//         node notes.js done 1
//         node notes.js remove 1
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const FILE = path.join(import.meta.dirname, "notes.json");

console.log("PATH => ", FILE);

const [command, ...words] = process.argv.slice(2); // first word = command, rest = text
const text = words.join(" ");

async function load() {
  try {
    return JSON.parse(await readFile(FILE, "utf8")); // text => array of objects
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

const save = (notes) => writeFile(FILE, JSON.stringify(notes, null, 2));

const notes = await load();
const index = Number(text) - 1; // users count from 1, arrays count from 0

switch (command) {
  case "add": // CREATE
    if (!text) {
      console.log('Write something after "add"');
      break;
    }
    notes.push({ id: Date.now(), text, done: false });
    await save(notes);
    console.log("Saved:", text);
    break;

  case "list": // READ
    if (notes.length === 0) console.log("No notes yet");
    notes.forEach((n, i) =>
      console.log(`${i + 1}. [${n.done ? "x" : " "}] ${n.text}`),
    );
    break;

  case "done": // UPDATE
    if (!notes[index]) {
      console.log("No note with that number");
      break;
    }
    notes[index].done = true;
    await save(notes);
    console.log("Done:", notes[index].text);
    break;

  case "remove": {
    // DELETE
    if (!notes[index]) {
      console.log("No note with that number");
      break;
    }
    const [removed] = notes.splice(index, 1); // splice cuts items out of an array
    await save(notes);
    console.log("Removed:", removed.text);
    break;
  }

  default:
    console.log(
      "Commands: add <text> | list | done <number> | remove <number>",
    );
}
