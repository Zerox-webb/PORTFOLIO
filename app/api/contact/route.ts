import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Please fill in all fields (name, email, message).' },
        { status: 400 }
      );
    }

    // Format timestamp in Indian Standard Time (IST - Asia/Kolkata, UTC+05:30)
    const istTimestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      dateStyle: 'full',
      timeStyle: 'medium',
    }) + ' IST';

    // Post to FormSubmit service to deliver email directly to talkwithkaran77@gmail.com
    const response = await fetch('https://formsubmit.co/ajax/talkwithkaran77@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        name,
        email,
        message,
        "Submitted At (IST)": istTimestamp,
        _subject: `Portfolio Contact: Message from ${name} (${istTimestamp})`,
        _autoresponse: `Hi ${name},\n\nThank you for reaching out! I received your message sent on ${istTimestamp} and will get back to you as soon as possible.\n\nBest regards,\nKaran Kumar Motton`,
        _template: 'table',
        _captcha: 'false',
      }),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Failed to send email:', errorData);
      return NextResponse.json(
        { error: 'Failed to deliver message. Please try again later.' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error('Contact submission error:', err);
    return NextResponse.json(
      { error: err.message || 'An unexpected error occurred.' },
      { status: 500 }
    );
  }
}
