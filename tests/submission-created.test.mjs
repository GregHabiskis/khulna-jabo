import assert from "node:assert/strict";
import { test } from "node:test";
import handler from "../netlify/functions/submission-created.ts";

const ride = (data, form_name = "ride-request") => new Request("https://example.test", {
  method: "POST",
  body: JSON.stringify({ payload: { form_name, data } }),
});

test("sends plain text only for non-honeypot ride requests", async (t) => {
  const keys = { TELEGRAM_BOT_TOKEN: "test-token", TELEGRAM_CHAT_ID: "test-chat" };
  for (const [key, value] of Object.entries(keys)) {
    const previous = process.env[key];
    process.env[key] = value;
    t.after(() => {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
    });
  }
  const fetch = t.mock.method(globalThis, "fetch", async () => new Response());
  const log = t.mock.method(console, "error", () => {});

  assert.equal((await handler(ride({}, "other"))).status, 200);
  assert.equal((await handler(ride({ "bot-field": " " }))).status, 200);
  assert.equal(fetch.mock.callCount(), 0);

  assert.equal((await handler(ride({
    name: "  A &\n  B ",
    phone: "01711-123456",
    pickup: "x".repeat(201),
    date: "2026-12-12",
    time: "12:30 PM",
  }))).status, 200);
  assert.equal(fetch.mock.callCount(), 1);
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, "https://api.telegram.org/bottest-token/sendMessage");
  assert.equal(options.method, "POST");
  assert.deepEqual(JSON.parse(options.body), {
    chat_id: "test-chat",
    text: `New ride request\nName: A & B\nPhone: 01711-123456\nPickup: ${"x".repeat(200)}\nDestination: -\nDate: 2026-12-12\nTime: 12:30 PM\nWhatsApp: https://wa.me/8801711123456`,
  });

  fetch.mock.mockImplementation(async () => new Response("bad test-token", { status: 403 }));
  assert.equal((await handler(ride({ phone: "+880 1711-123456" }))).status, 200);
  assert.match(JSON.parse(fetch.mock.calls[1].arguments[1].body).text, /WhatsApp: https:\/\/wa\.me\/8801711123456$/);
  assert.deepEqual(log.mock.calls[0].arguments, ["Telegram notification failed:", 403, "bad [redacted]"]);

  fetch.mock.mockImplementation(async () => { throw new Error("secret URL"); });
  assert.equal((await handler(ride({}))).status, 200);
  assert.deepEqual(log.mock.calls[1].arguments, ["Telegram notification failed:", "Error"]);
  assert.equal((await handler(new Request("https://example.test"))).status, 200);
  assert.equal(fetch.mock.callCount(), 3);
});
