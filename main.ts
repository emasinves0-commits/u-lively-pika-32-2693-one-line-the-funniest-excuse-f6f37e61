// ExcuseForge — tone-matched excuses for running late to work, in one tap.
// Writes the store listing to /output/entry.txt (falls back to ./entry.txt
// when /output is not writable, so local runs work too).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const listing = [
  "Late again? ExcuseForge writes your excuse before your coffee cools —",
  "tell it your boss's mood, how late you are, and your commute, and it",
  "invents a tone-matched one-liner: \"My cat filed a formal complaint about",
  "my alarm clock, and HR backed her up.\" Pick Boss-Proof, Honest, or",
  "Unhinged, check the believability score, then one-tap send it to Slack",
  "or your boss. Commute alerts warn you before you're late; a no-repeat",
  "history means you never reuse a lie. Download ExcuseForge.",
].join(" ");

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
