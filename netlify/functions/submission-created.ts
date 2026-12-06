function trimmed(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function oneLine(value: string) {
  return value.replace(/\s+/g, " ");
}

function elapsedAtLeastThreeSeconds(fields: Record<string, unknown>) {
  const started = trimmed(fields["form-started-at"]);
  const submitted = trimmed(fields["form-submitted-at"]);
  // Client clocks avoid counting Netlify's queue time; these are spam signals, not proof.
  return /^\d{13}$/.test(started) && /^\d{13}$/.test(submitted)
    && Number(submitted) - Number(started) >= 3_000;
}

export default async function submissionCreated(request: Request) {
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
    if (!elapsedAtLeastThreeSeconds(fields)) {
      console.warn("Ride request dropped: under 3 seconds or invalid timing.");
      return new Response("OK");
    }

    const name = trimmed(fields.name);
    const phone = oneLine(trimmed(fields.phone));
    const pickup = trimmed(fields.pickup);
    const destination = trimmed(fields.destination);
    const date = oneLine(trimmed(fields.date));
    const time = oneLine(trimmed(fields.time));
    const plainPhone = phone.replace(/[\s-]/g, "");
    if ([name, pickup, destination].some((value) => !value || value.length > 120)
      || !/^(?:\+88)?01\d{9}$/.test(plainPhone)
      || !date || date.length > 200 || !time || time.length > 200) {
      return new Response("OK");
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) {
      console.error("Telegram notification skipped: missing environment variables.");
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
      const body = await response.text().catch(() => "(unavailable)");
      console.error(
        "Telegram notification failed:",
        response.status,
        body.replaceAll(token, "[redacted]").replaceAll(chatId, "[redacted]"),
      );
    }
  } catch (error) {
    // Fetch errors can contain the request URL, which carries the bot token.
    console.error(
      "Telegram notification failed:",
      error instanceof Error ? error.name : "Unknown error",
    );
  }

  return new Response("OK");
}
