function clean(value: unknown) {
  return typeof value === "string"
    ? value.replace(/\s+/g, " ").trim().slice(0, 200).trimEnd() || "-"
    : "-";
}

export default async function submissionCreated(request: Request) {
  try {
    const { payload } = (await request.json()) as {
      payload?: { form_name?: string; data?: Record<string, unknown> };
    };
    if (payload?.form_name !== "ride-request") return new Response("OK");

    const fields = payload.data;
    if (!fields || typeof fields !== "object" || fields["bot-field"]) {
      return new Response("OK");
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) {
      console.error("Telegram notification skipped: missing environment variables.");
      return new Response("OK");
    }

    const phone = clean(fields.phone);
    const digits = phone.replace(/[\s+-]/g, "");
    const normalized = digits.startsWith("01") ? `88${digits}` : digits;
    const whatsapp = /^\d+$/.test(normalized) ? `https://wa.me/${normalized}` : "-";
    const text = [
      "New ride request",
      `Name: ${clean(fields.name)}`,
      `Phone: ${phone}`,
      `Pickup: ${clean(fields.pickup)}`,
      `Destination: ${clean(fields.destination)}`,
      `Date: ${clean(fields.date)}`,
      `Time: ${clean(fields.time)}`,
      `WhatsApp: ${whatsapp}`,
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
