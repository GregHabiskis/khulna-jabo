import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { siteTemplates } from "../tina/site-templates.ts";
import { displayPhone, fareError, fareKeys } from "../src/lib/site-validation.mjs";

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
    const fields = siteTemplates.find(({ name }) => name === _template).fields;
    checkFields(content, fields, _template);
    if (_template === "settings") {
      const phone = fields.find(({ name }) => name === "phone").fields[0];
      const hours = fields.find(({ name }) => name === "hours").fields;
      assert.equal(phone.ui.validate(content.phone.tel), undefined);
      assert.equal(hours[0].ui.validate(content.hours.opens, content), undefined);
      assert.equal(hours[1].ui.validate(content.hours.closes, content), undefined);
    }
    if (_template === "fares") {
      for (const key of fareKeys) assert.equal(fareError(content[key]), undefined, key);
    }
  }
});

test("the Tina editor rejects invalid contact details, hours, and fares", () => {
  const settings = siteTemplates.find(({ name }) => name === "settings").fields;
  const phone = settings.find(({ name }) => name === "phone").fields[0];
  const [opens, closes] = settings.find(({ name }) => name === "hours").fields;
  assert.match(phone.ui.validate("01911678797"), /international phone number/);
  assert.match(opens.ui.validate("9:00"), /24-hour HH:MM/);
  assert.match(closes.ui.validate("08:00", { hours: { opens: "09:00" } }), /later than opening/);
  assert.equal(closes.ui.validate("19:00", { hours: { opens: "09:00" } }), undefined);
  const fares = siteTemplates.find(({ name }) => name === "fares").fields;
  for (const key of fareKeys) {
    const { validate } = fares.find(({ name }) => name === key).ui;
    for (const value of [-25, Infinity, NaN]) assert.match(validate(value), /finite fare/);
    assert.equal(validate(0), undefined);
  }
});

test("changing the canonical contact number changes the formatted number", () => {
  assert.equal(displayPhone("+8801911678797"), "+880 1911-678797");
  assert.equal(displayPhone("+8801712345678"), "+880 1712-345678");
});
