import { createHash } from "node:crypto";

// Git may check out the same Markdown as CRLF or LF. Preserve every other character.
export function reviewSourceHash(text) {
  return createHash("sha256").update(text.replaceAll("\r\n", "\n"), "utf8").digest("hex");
}