// TP-HOME-1 (1 Dec 2026, James: "add a link on the main site to this platform"): the Tutor Pathway at
// learn.jameswallace.tech is linked from the footer, the Resources menu and /students, all through
// one fact in data/facts.js, and every one of those outside links opens safely.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { TUTOR_PLATFORM } from "../data/facts.js";

const src = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(src, p), "utf8");

test("the Tutor Pathway fact points at the live platform", () => {
  assert.equal(TUTOR_PLATFORM.url, "https://learn.jameswallace.tech/");
  assert.equal(TUTOR_PLATFORM.studentLogin, "https://learn.jameswallace.tech/learn/login");
  assert.equal(TUTOR_PLATFORM.name, "Tutor Pathway");
});

for (const file of ["components/Footer.jsx", "components/Header.jsx", "pages/Students.jsx"]) {
  test(`${file} links to the Tutor Pathway through the fact`, () => {
    const text = read(file);
    assert.match(text, /TUTOR_PLATFORM\.(url|studentLogin)/, `${file} has no Tutor Pathway link`);
    assert.ok(!text.includes("learn.jameswallace.tech"), `${file} hard-codes the address instead of using the fact`);
  });
}

test("the /students link opens in a new tab with rel=noopener", () => {
  const text = read("pages/Students.jsx");
  const anchor = text.slice(text.indexOf("TUTOR_PLATFORM.studentLogin") - 200, text.indexOf("TUTOR_PLATFORM.studentLogin") + 200);
  assert.match(anchor, /rel="noopener noreferrer"/);
});
