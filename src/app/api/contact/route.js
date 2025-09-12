import nodemailer from "nodemailer";

export async function POST(req) {
  const data = await req.json();

  const { firstName, lastName, email, phone, message } = data;

  if (!email || !phone) {
    return new Response(
      JSON.stringify({ error: "Email and phone are required." }),
      { status: 400 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"Patch Makers USA" <${process.env.SMTP_USER}>`,
      to: "support@theamericanpatch.com",
      subject: `Contact Form Patch Makers USA`,
      html: `
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `,
    });

    await transporter.sendMail({
      from: `"Patch Makers USA" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Thank you for contacting Patch Makers USA",
      html: `
        <p>Hi ${firstName},</p>
        <p>Thank you for reaching out to Patch Makers USA. We’ve received your message and will get back to you shortly.</p>
        <p><strong>Your Message:</strong></p>
        <blockquote>${message}</blockquote>
        <p>Warm regards,<br/>Patch Makers USA Team</p>
      `,
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    console.error("Email send error:", error);
    return new Response(JSON.stringify({ error: "Failed to send email" }), {
      status: 500,
    });
  }
}
