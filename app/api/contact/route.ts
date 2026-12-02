import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // --- Demo mode -------------------------------------------------------
    // No message is actually sent. To send real emails, plug an email
    // provider here (e.g. Resend) using an API key from env:
    //
    //   import { Resend } from "resend";
    //   const resend = new Resend(process.env.RESEND_API_KEY);
    //   await resend.emails.send({
    //     from: "UniKyn <hello@unikyn.com>",
    //     to: "hello@unikyn.com",
    //     subject: `New enquiry from ${name}`,
    //     text: message,
    //   });
    // ---------------------------------------------------------------------

    await new Promise((r) => setTimeout(r, 700)); // simulate network

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
