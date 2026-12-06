import { dhakaRideMinute, parseFormattedRideTime, validateRideSchedule } from "../../src/lib/ride-time.ts";

const notificationFailed = "BOOKING_TELEGRAM_FAILURE";

function trimmed(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function oneLine(value: string) {
  return value.replace(/\s+/g, " ");
}

export default async function submissionCreated(request: Request) {
  const arrival = new Date();
  try {
    const { payload } = (await request.json()) as {
      payload?: { form_name?: string; data?: Record<string, unknown> };
    };
    if (payload?.form_name !== "ride-request") return new Response("OK");

    const fields = payload.data;
    if (!fields || typeof fields !== "object") return new Response("OK");
    if (fields["bot-field"]) {
      console.warn("Ride request dropped: honeypot filled.");
      return new Response("OK");
    }
    const name = trimmed(fields.name);
    const phone = oneLine(trimmed(fields.phone));
    const pickup = trimmed(fields.pickup);
    const destination = trimmed(fields.destination);
    const date = trimmed(fields.date);
    const time = trimmed(fields.time);
    const plainPhone = phone.replace(/[\s-]/g, "");
    if ([name, pickup, destination].some((value) => !value || value.length > 120)
      || !/^(?:\+88)?01\d{9}$/.test(plainPhone)
      || validateRideSchedule(date, parseFormattedRideTime(time), undefined, dhakaRideMinute(arrival))) {
      return new Response("OK");
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) {
      console.error(notificationFailed, "missing_configuration");
      return new Response("OK");
    }

    const normalized = plainPhone.startsWith("+") ? plainPhone.slice(1) : `88${plainPhone}`;
    const text = [
      "New ride request",
      `Name: ${oneLine(name)}`,
      `Phone: ${phone}`,
      `Pickup: ${oneLine(pickup)}`,
      `Destination: ${oneLine(destination)}`,
      `Date: ${date}`,
      `Time: ${time}`,
      `WhatsApp: https://wa.me/${normalized}`,
    ].join("\n");

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text }),
        redirect: "error",
        signal: AbortSignal.timeout(5_000),
      },
    );

    if (!response.ok) {
      console.error(notificationFailed, "telegram_http_error", response.status);
    }
  } catch {
    // Do not log payloads or exceptions (fetch errors may contain the bot token).
    console.error(notificationFailed, "processing_error");
  }

  return new Response("OK");
}
