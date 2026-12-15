import { NextResponse } from "next/server";

// Sends contact form messages by email through Resend (https://resend.com).
// Needs RESEND_API_KEY, and fuentelos.com verified as a sending domain there.
const TO = "karen.gudmundson@fuentelos.com";
const FROM = "Fuentelo's Website <website@fuentelos.com>";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = Object(await request.json());
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }

  const read = (key: string) => {
    const value = data[key];
    return typeof value === "string" ? value.trim() : "";
  };
  // Single-line fields: these go in the subject and headers, so no line breaks.
  const readLine = (key: string) => read(key).replace(/\s+/g, " ");

  // Hidden field that people never see. Only bots fill it in, so drop those
  // messages while letting the bot think it worked.
  if (read("website")) return NextResponse.json({ ok: true });

  const name = readLine("name");
  const email = readLine("email");
  const phone = readLine("phone");
  const message = read("message");

  const valid =
    name && name.length <= 100 &&
    EMAIL_PATTERN.test(email) && email.length <= 254 &&
    phone.length <= 40 &&
    message && message.length <= 5000;
  if (!valid) return NextResponse.json({ error: "invalid" }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set, so the message was not sent.");
    return NextResponse.json({ error: "unavailable" }, { status: 500 });
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: FROM,
        to: [TO],
        // Hitting "Reply" answers the visitor directly.
        reply_to: email,
        subject: `Website message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not given"}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      console.error("Contact form: Resend rejected the message.", response.status, await response.text());
      return NextResponse.json({ error: "failed" }, { status: 502 });
    }
  } catch (error) {
    console.error("Contact form: could not reach Resend.", error);
    return NextResponse.json({ error: "failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
