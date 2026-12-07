import { mkdirSync, writeFileSync } from "node:fs";

// One line, in the GPS unit's own calm voice: it announces arrival with total
// confidence, then admits it is just as lost as the driver — and pivots to
// admiring the view instead of apologising. No "recalculating" gag.
const entry =
  "You have arrived at your destination: a lake. I had no idea it was a lake either, but honestly, the view is lovely.";

if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} chars; gate requires 1-200`);
}
if (entry.trim().length === 0) throw new Error("entry is only whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`wrote ${entry.length} chars to /output/entry.txt`);
