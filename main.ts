import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Tell my charger I loved him; I saw 847 unread tabs, a 2 a.m. update, and still chose to light your face one last time.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 150) throw new Error("length out of range");
  if (text.includes("\n") || text.includes("\r")) throw new Error("must be one line");
  if (!/^[\x20-\x7e]+$/.test(text)) throw new Error("must be printable ASCII");
  if (text.includes("  ")) throw new Error("no double spaces");
  // Phone first-person beats: charger farewell before the final light.
  const charger = text.indexOf("charger");
  const light = text.indexOf("light your face");
  if (charger < 0 || light < 0 || charger >= light) throw new Error("beat order broken");
  if (!text.includes("I loved") || !text.includes("I saw")) throw new Error("must stay first-person");
  if (!text.endsWith("one last time.")) throw new Error("must end on the last-words beat");
  if (text !== text.trim()) throw new Error("no leading or trailing space");
}

// Dying-phone voice: first person throughout, ending on the lit
// face rather than on a generic goodbye.
if (!line.includes("I loved") || !line.endsWith("one last time.")) {
  throw new Error("last line must stay first-person to the end");
}

validate(line);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
if (readFileSync(outPath, "utf8") !== line + "\n") throw new Error("readback mismatch");
console.log(line);
