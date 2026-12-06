import assert from "node:assert/strict";
import { test } from "node:test";
import handler from "../netlify/functions/submission-created.ts";

const ride = (data, form_name = "ride-request") => new Request("https://example.test", {
  method: "POST",
  body: JSON.stringify({ payload: { form_name, data } }),
});

test("only forwards valid ride requests and reports alert failures without booking data", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date("2026-12-12T06:30:59.999Z") });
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
  const warn = t.mock.method(console, "warn", () => {});
  const valid = {
    name: "  A &\n  B ",
    phone: " 01711-123456 ",
    pickup: ` ${"x".repeat(120)} `,
    destination: " KUET ",
    date: " 2026-12-12 ",
    time: " 12:30 PM ",
  };
  const expectOK = async (request) => {
    const response = await handler(request);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), "OK");
  };

  await expectOK(ride(valid, "other"));
  for (const change of [
    { "bot-field": "private spam content" },
    { date: "2026-12-11", "form-submitted-at": "1796515203000" },
    { date: "2027-02-29" },
    { date: "12/13/2026" },
    { time: "12:29 PM" },
    { time: "08:59 AM" },
    { time: "07:01 PM" },
    { time: "12: 30 PM" },
    { phone: "01711-12345" },
    { phone: "02111-123456" },
    { phone: "8801711123456" },
    { name: "x".repeat(121) },
    { pickup: "x".repeat(121) },
    { destination: "x".repeat(121) },
    { destination: " " },
  ]) {
    await expectOK(ride({ ...valid, ...change }));
  }
  assert.equal(fetch.mock.callCount(), 0);
  assert.deepEqual(warn.mock.calls.map(({ arguments: args }) => args), [
    ["Ride request dropped: honeypot filled."],
  ]);

  await expectOK(ride(valid));
  assert.equal(fetch.mock.callCount(), 1);
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, "https://api.telegram.org/bottest-token/sendMessage");
  assert.equal(options.method, "POST");
  assert.deepEqual(JSON.parse(options.body), {
    chat_id: "test-chat",
    text: `New ride request\nName: A & B\nPhone: 01711-123456\nPickup: ${"x".repeat(120)}\nDestination: KUET\nDate: 2026-12-12\nTime: 12:30 PM\nWhatsApp: https://wa.me/8801711123456`,
  });

  await expectOK(ride({ ...valid, time: "12:31 PM", phone: "+880 1711-123456", "form-started-at": "1796515200000", "form-submitted-at": "1796515200001" }));
  assert.match(JSON.parse(fetch.mock.calls[1].arguments[1].body).text, /WhatsApp: https:\/\/wa\.me\/8801711123456$/);
  assert.equal(log.mock.callCount(), 0);

  fetch.mock.mockImplementation(async () => new Response("private ride data and token", { status: 403 }));
  await expectOK(ride(valid));

  fetch.mock.mockImplementation(async () => { throw new Error("secret URL"); });
  await expectOK(ride(valid));
  delete process.env.TELEGRAM_BOT_TOKEN;
  await expectOK(ride(valid));
  assert.deepEqual(log.mock.calls.map(({ arguments: args }) => args), [
    ["BOOKING_TELEGRAM_FAILURE", "telegram_http_error", 403],
    ["BOOKING_TELEGRAM_FAILURE", "processing_error"],
    ["BOOKING_TELEGRAM_FAILURE", "missing_configuration"],
  ]);
  await expectOK(new Request("https://example.test"));
  assert.equal(fetch.mock.callCount(), 4);
});
