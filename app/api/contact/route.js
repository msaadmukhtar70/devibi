// app/api/contact/route.js
import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  subjectLine,
  contactSubmissionHtml,
  contactSubmissionText,
} from "@/lib/email/contactSubmission";
import {
  receiptSubject,
  contactReceiptHtml,
  contactReceiptText,
} from "@/lib/email/contactReceipt"; // ⬅️ NEW

export async function POST(req) {
  try {
    const formData = await req.formData();
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone") || "";
    const company = formData.get("company") || "";
    const message = formData.get("message");
    const website = formData.get("website"); // honeypot

    if (website) return NextResponse.json({ ok: true }, { status: 200 });
    if (!name || !email || !message)
      return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });

    const subj = subjectLine(name, company, message);
    const html = contactSubmissionHtml({ name, email, phone, company, message });
    const text = contactSubmissionText({ name, email, phone, company, message });

    if (!process.env.RESEND_API_KEY) {
      console.log("Contact submission (no email configured):", { name, email, phone, company, message });
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    // 1) send to you
    await resend.emails.send({
      from: "Devibi Contact Form <site-contactform-submission@devibi.com>",
      to: "hello@devibi.com",
      reply_to: email,
      subject: subj,
      html,
      text,
    });

    // 2) confirmation to the submitter
    await resend.emails.send({
      from: "Devibi <no-reply@devibi.com>",
      to: email,
      reply_to: "hello@devibi.com",
      subject: receiptSubject(name),
      html: contactReceiptHtml({ name, message }),
      text: contactReceiptText({ name, message }),
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
