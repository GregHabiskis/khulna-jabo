import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { siteTemplates } from "../tina/site-templates.ts";

const directory = new URL("../content/site/", import.meta.url);

function checkFields(data, fields, path) {
  assert.deepEqual(Object.keys(data).sort(), fields.map(({ name }) => name).sort(), path);
  for (const field of fields) {
    const value = data[field.name];
    const key = `${path}.${field.name}`;
    if (field.list) assert.ok(Array.isArray(value), key);
    for (const entry of field.list ? value : [value]) {
      assert.equal(typeof entry, field.type, key);
      if (field.type === "object") checkFields(entry, field.fields, key);
      if (field.options) assert.ok(field.options.includes(entry), key);
    }
  }
}

test("every content property has a matching Tina field and every template has a document", () => {
  const files = readdirSync(directory).filter((file) => file.endsWith(".json")).sort();
  assert.deepEqual(files, siteTemplates.map(({ name }) => `${name}.json`).sort());
  for (const file of files) {
    const { _template, ...content } = JSON.parse(readFileSync(new URL(file, directory), "utf8"));
    assert.equal(`${_template}.json`, file);
    checkFields(content, siteTemplates.find(({ name }) => name === _template).fields, _template);
  }
});
