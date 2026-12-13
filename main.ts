import fs from "fs";

process.umask(0o022);

const excuse =
  "I arrived 20 minutes early, hid in my car so I wouldn't look eager, fell asleep, and woke up 12 minutes late, 30 feet from the door.";

// Gate from RULES.txt: /output/entry.txt is UTF-8 text of 1 to 200
// characters, not only white space.
const chars = [...excuse].length;
if (chars < 1 || chars > 200 || excuse.trim() === "") {
  throw new Error("excuse must be 1-200 characters, got " + chars);
}

const dir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(dir, { recursive: true, mode: 0o755 });
const file = dir + "/entry.txt";
fs.writeFileSync(file, excuse + "\n", { mode: 0o644 });
fs.chmodSync(file, 0o644);
