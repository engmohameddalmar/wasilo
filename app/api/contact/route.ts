import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const TO = "wasilodigital@gmail.com";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const clean = (value: unknown, max = 200) => String(value ?? "").trim().slice(0, max);

    const name = clean(body?.name);
    const email = clean(body?.email);
    const niche = clean(body?.niche);
    const service = clean(body?.service);
    const message = clean(body?.message, 5000);

    // Hidden field that people never see. If it is filled in, a bot sent the form.
    if (clean(body?.company)) return NextResponse.json({ ok: true });

    if (!name || !message || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json({ ok: false, error: "Invalid input" }, { status: 400 });
    }

    const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
    if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
      throw new Error("GMAIL_USER or GMAIL_APP_PASSWORD is not set");
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
    });

    await transporter.sendMail({
      from: `"Wasilo Digital website" <${GMAIL_USER}>`,
      to: TO,
      replyTo: email, // pressing Reply answers the visitor
      subject: `New enquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Industry: ${niche || "Not selected"}`,
        `Service: ${service || "Not selected"}`,
        "",
        message,
      ].join("\n"),
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}