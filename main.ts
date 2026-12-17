import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";
import { sentence } from "./sentence.ts";

export function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${length}`);
  }
}

function main(): void {
  const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  validateEntry(sentence);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, `${sentence}\n`, "utf8");
  console.log(sentence.length);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}