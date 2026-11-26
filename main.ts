import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = "Confession: I don't actually read your whole document. I read the first paragraph, the last paragraph, and then I improvise with the confidence of a tenured professor.";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = `${outputDirectory}/entry.txt`;

try {
  mkdirSync(outputDirectory, { recursive: true });
  writeFileSync(outputPath, `${line}\n`, "utf8");
} catch (cause) {
  throw new Error(`Failed to write ${outputPath} from ${import.meta.url}`, { cause });
}

const characterCount = readFileSync(outputPath, "utf8").trim().length;
if (characterCount === 0 || characterCount > 200) {
  throw new Error(
    `Competition gate failed: entry.txt must contain 1–200 trimmed characters; got ${characterCount}.`,
  );
}
