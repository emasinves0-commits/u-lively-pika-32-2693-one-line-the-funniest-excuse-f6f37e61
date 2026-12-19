// SnoozeAlibi — a late-to-work excuse in 10 seconds, matched to the delay.
// Writes the store listing to /output/entry.txt (falls back to ./entry.txt
// when /output is not writable, so local runs work too).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const listing = [
  "SnoozeAlibi writes your late-to-work excuse in 10 seconds — matched to how late you are, your boss's mood, and your 9:00 standup.",
  "• 7 minutes late? Traffic. 47? “A swan sat on the train tracks and won the negotiation.”",
  "• Boss-Proof, Honest, or Unhinged tones",
  "• 0–100 believability score; below 60, it rewrites itself",
  "• One-tap send to Slack, Teams, or email; commute alerts; no-repeat history",
  "Download SnoozeAlibi — be late, but be legendary.",
].join("\n");

function writeEntry(path: string): boolean {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, listing + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

if (!writeEntry("/output/entry.txt")) {
  writeEntry("entry.txt");
}

console.log(listing);
console.log(`(${listing.length} characters)`);
