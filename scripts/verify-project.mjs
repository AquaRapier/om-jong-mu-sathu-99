import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const manifest = JSON.parse(await readFile(path.join(root, "data", "cards.json"), "utf8"));
const expectedIds = Array.from({ length: 10 }, (_, index) => String(index + 1).padStart(2, "0"));

assert.equal(manifest.cards.length, 10, "expected exactly 10 cards");
assert.deepEqual(manifest.cards.map((card) => card.id), expectedIds, "cards must be in numeric order");
assert.equal(new Set(manifest.cards.map((card) => card.id)).size, 10, "card ids must be unique");

for (let index = 0; index < expectedIds.length; index += 1) {
  const id = expectedIds[index];
  const card = manifest.cards[index];
  assert.equal(card.targetIndex, index, `targetIndex for ${id} must be ${index}`);
  assert.equal(manifest.ar.targetIndexToCardId[String(index)], id, `targetIndex mapping for ${id} is incorrect`);
  assert.equal(card.targetName, `tag_${id}`, `tag target name for ${id} is incorrect`);
  assert.equal(path.basename(card.tagImage), `tag_${id}.jpg`, `Tag Card path for ${id} is incorrect`);
  assert.equal(path.basename(card.contentImage), `in_${id}.jpg`, `In-card path for ${id} is incorrect`);
  for (const imagePath of [card.tagImage, card.contentImage]) {
    const localPath = path.join(root, imagePath.replace(/^\.\//, ""));
    const bytes = await readFile(localPath);
    assert(bytes.length > 100_000, `${imagePath} looks unexpectedly small`);
    assert.deepEqual([...bytes.subarray(0, 3)], [0xff, 0xd8, 0xff], `${imagePath} is not a JPEG image`);
  }
}

assert(manifest.cards.every((card) => !card.title && !card.skillDescription && !card.usage), "unsupplied card details must stay blank");
console.log("PASS: ten unique cards, numeric target mapping, image paths, JPEG signatures, and blank unsupplied card details.");

try {
  await access(path.join(root, "assets", "targets.mind"));
  console.log("PASS: assets/targets.mind exists.");
} catch {
  console.warn("PENDING: assets/targets.mind has not been generated; live image tracking cannot run yet.");
}
