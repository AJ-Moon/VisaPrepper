import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

// Keep in step with scripts/subset-fonts.py.
const URDU = new Set("ءآأؤئابپتٹثجچحخدڈذرڑزژسشصضطظعغفقکگلمنںوہۂۃھیےۓۀةكهيى،؛؟۔٪٫٬\u0670");
const inRange = (code: number, ...ranges: [number, number][]) => ranges.some(([from, to]) => code >= from && code <= to);

function covered(character: string) {
  const code = character.codePointAt(0)!;
  if (inRange(code, [0x0600, 0x06ff], [0x0750, 0x077f], [0xfb50, 0xfdff], [0xfe70, 0xfefe])) {
    return URDU.has(character) || inRange(code, [0x0600, 0x0603], [0x0610, 0x0614], [0x064b, 0x0655], [0x0660, 0x0669], [0x06f0, 0x06f9]);
  }
  // Latin letters outside the kept ranges would fall back to another typeface in headings.
  if (inRange(code, [0x0180, 0x024f], [0x1e00, 0x1eff])) return false;
  return true;
}

test("the trimmed fonts cover every Urdu and Latin character on the site", () => {
  const files = ["app", "components", "lib", "content"].flatMap((dir) =>
    fs.readdirSync(dir, { recursive: true, encoding: "utf8" }).filter((file) => /\.(tsx?|mdx)$/.test(file)).map((file) => `${dir}/${file}`),
  );
  for (const file of files) {
    const missing = [...new Set(fs.readFileSync(file, "utf8"))].filter((character) => !covered(character));
    assert.deepEqual(missing, [], `${file} uses characters missing from the trimmed fonts`);
  }
});
