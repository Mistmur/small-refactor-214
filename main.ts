/**
 * Make.fun contest entry: "Small Refactor, 214 Files, One Line".
 *
 * Writes exactly one file, entry.txt, containing one non-blank English line of
 * at most 140 Unicode characters, UTF-8 encoded, followed by a single newline.
 *
 * Deterministic by construction: no clock, no randomness, no network, no
 * arguments, no other input. The only environment variable read is
 * MAKEFUN_OUTPUT_DIR (default "/output"), which selects the destination folder.
 *
 * Usage:
 *   node main.ts
 *   MAKEFUN_OUTPUT_DIR=./out node main.ts
 *
 * Node 22.18+ runs TypeScript directly. Node 22.6 to 22.17 need
 * --experimental-strip-types.
 */

declare const require: (id: string) => any;

const fs: any = require("node:fs");
const path: any = require("node:path");

const MAX_CHARS: number = 140;
const FILE_NAME: string = "entry.txt";
const DEFAULT_OUTPUT_DIR: string = "/output";

/**
 * The entry line: 73 characters, one line, printable ASCII, within the
 * 140-character limit. It is a fixed literal; nothing here builds or varies it.
 */
const ENTRY_LINE: string =
  "chore: cut one console.log, filed a rollback ticket per file, 214 of them";

function fail(message: string): never {
  process.stderr.write("main.ts: " + message + "\n");
  process.exit(1);
}

function charLength(text: string): number {
  return Array.from(text).length;
}

function resolveOutputDir(): string {
  const configured: string | undefined = process.env.MAKEFUN_OUTPUT_DIR;
  const chosen: string =
    typeof configured === "string" && configured.trim() !== ""
      ? configured.trim()
      : DEFAULT_OUTPUT_DIR;
  return path.resolve(chosen);
}

function assertValidLine(line: string): number {
  if (line.trim() === "") {
    fail("entry line is blank");
  }
  if (/[\r\n]/.test(line)) {
    fail("entry line must be a single line");
  }
  if (/[^\x20-\x7E]/.test(line)) {
    fail("entry line must be printable ASCII English");
  }
  const length: number = charLength(line);
  if (length > MAX_CHARS) {
    fail("entry line is " + length + " characters, limit is " + MAX_CHARS);
  }
  return length;
}

function main(): void {
  const length: number = assertValidLine(ENTRY_LINE);
  const outputDir: string = resolveOutputDir();

  fs.mkdirSync(outputDir, { recursive: true });

  const target: string = path.join(outputDir, FILE_NAME);
  fs.writeFileSync(target, ENTRY_LINE + "\n", { encoding: "utf8" });

  process.stdout.write(
    "wrote " + target + " (" + length + " chars, utf-8)\n"
  );
}

main();
