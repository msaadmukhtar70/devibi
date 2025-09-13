import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(req) {
  try {
    const formData = await req.formData();
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone') || '';
    const company = formData.get('company') || '';
    const message = formData.get('message');
    const website = formData.get('website'); // honeypot

    // Check honeypot (spam protection)
    if (website) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
    }

    // Check if RESEND_API_KEY is configured
    if (!process.env.RESEND_API_KEY) {
      console.log('Contact form submission received:', {
        name,
        email,
        phone,
        company,
        message
      });
      return NextResponse.json({ 
        ok: true, 
        message: 'Contact form submitted successfully. Email service configuration needed for delivery.' 
      }, { status: 200 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: 'Devibi Contact <onboarding@resend.dev>',
      to: 'hello@devibi.com',
      reply_to: email,
      subject: 'New Contact Form Submission',
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || '-'}`,
        `Company: ${company || '-'}`,
        '',
        'Message:',
        message
      ].join('\n'),
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error('Contact form error:', err);
    return NextResponse.json({ ok: false, error: 'Server error' }, { status: 500 });
  }
}