import { NextRequest, NextResponse } from "next/server";
import { checkBotId } from "botid/server";

export async function POST(req: NextRequest) {
  // verifies if request is coming from bot using BotId by Vercel
  const verification = await checkBotId();

  if (verification.isBot) {
    return NextResponse.json(
      { error: "Request blocked" },
      { status: 403 },
    );
  }

  // continues processing request if not from bot
  const { name, email, message } = await req.json();

  const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: process.env.EMAILJS_SERVICE_ID,
      template_id: process.env.EMAILJS_TEMPLATE_ID,
      user_id: process.env.EMAILJS_PUBLIC_KEY,
      accessToken: process.env.EMAILJS_PRIVATE_KEY,
      template_params: { name, email, message },
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    return NextResponse.json({ error: text }, { status: res.status });
  }

  return NextResponse.json({ ok: true });
}