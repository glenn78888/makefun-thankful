// Local check: two runs, same bytes, code point count, byte count.
import { createHash } from "node:crypto";
import { readFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";

const runs = [".build/v1", ".build/v2"];
for (const dir of runs) {
  rmSync(dir, { recursive: true, force: true });
  execFileSync(process.execPath, [".build/run.mjs", dir], { stdio: "inherit" });
}

const texts = runs.map((dir) => readFileSync(`${dir}/entry.txt`));

for (const [i, text] of texts.entries()) {
  const sha = createHash("sha256").update(text).digest("hex");
  console.log(`${runs[i]}/entry.txt  bytes=${text.length}  codePoints=${[...text.toString("utf8")].length}  sha256=${sha}`);
}

console.log(texts[0].equals(texts[1]) ? "IDENTICAL" : "DIFFERENT");
