const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const share = new URL(fs.readFileSync("README.md", "utf8").match(/https:\/\/[^ )]+\/setup\/\?[^)]+/)[0]);
const ids = new Set();
const images = new Set();
for (const type of ["decks", "trucks", "wheels"]) {
  const rows = require("../assets/catalog/" + type + ".json");
  const slugs = new Set();
  for (const { id, title, slug, image } of rows) {
    assert.ok(title && slug && Number.isInteger(id));
    assert.ok(!ids.has(id), "Duplicate product " + id);
    assert.ok(!slugs.has(slug), "Duplicate slug " + slug);
    assert.match(image, /^\/(products\/\d+|image-not-found)\.jpg$/);
    ids.add(id);
    slugs.add(slug);
    images.add(image);
  }
  assert.ok(slugs.has(share.searchParams.get(type)), "Broken example setup for " + type);
  console.log(type, rows.length);
}
for (const image of images) {
  const source = fs.readFileSync(path.join("static", image));
  assert.equal(source.readUInt16BE(0), 0xffd8, image);
  assert.ok(source.equals(fs.readFileSync(path.join("docs", image))), image);
}
for (const name of fs.readdirSync("docs/_nuxt").filter(name => name.endsWith(".js"))) {
  const js = fs.readFileSync(path.join("docs/_nuxt", name), "utf8");
  assert.doesNotMatch(js, /longboardsetup\.com|wp-json|wp-longboardsetup\.s3/, name);
}
console.log(ids.size, "products verified");
