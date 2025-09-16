import nodemailer from "nodemailer";

export async function POST(req) {
  const formData = await req.formData();
  const data = Object.fromEntries(formData.entries());

  const {
    width,
    height,
    product,
    backing,
    quantity,
    fullName,
    email,
    phone,
    budget,
    message,
  } = data;

  const file = formData.get("file");

  if (!email || !phone) {
    return new Response(
      JSON.stringify({ error: "Email and phone are required." }),
      { status: 400 }
    );
  }

    let attachments = [];

  if (file && file.size > 0) {
    const allowedTypes = ["application/pdf", "image/png", "image/jpeg"];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
      return new Response(
        JSON.stringify({
          error: "Invalid file type. Only PDF, PNG, JPG, JPEG allowed.",
        }),
        { status: 400 }
      );
    }

    if (file.size > maxSize) {
      return new Response(
        JSON.stringify({ error: "File too large. Max 5MB allowed." }),
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    attachments.push({
      filename: file.name,
      content: buffer,
      contentType: file.type,
    });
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
      subject: `Quote Form Patch Makers USA`,
      html: `
              <p><strong>Width:</strong> ${width}</p>
              <p><strong>Height:</strong> ${height}</p>
              <p><strong>Product:</strong> ${product}</p>
              <p><strong>Backing:</strong> ${backing}</p>
              <p><strong>Quantity:</strong> ${quantity}</p>
              <p><strong>Full Name:</strong> ${fullName}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Budget:</strong> ${budget}</p>
              <p><strong>Message:</strong><br/>${message}</p>
            `,
            attachments,
    });

    await transporter.sendMail({
      from: `"Patch Makers USA" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Thank you for contacting Patch Makers USA",
      html: `
        <p>Hi ${fullName},</p>
        <p>Thank you for reaching out to Patch Makers USA. We’ve received your message and will get back to you shortly.</p>
        <p><strong>Your Message:</strong></p>
        <blockquote>${message}</blockquote>
        <p>Warm regards,<br/>Patch Makers USA Team</p>
      `,
    });

    return new Response(JSON.stringify({ success: true }), { status: 200 });
  } catch (error) {
    console.error("Email send error:", error);
    return new Response(JSON.stringify({ error: "Failed to send message. Try again." }), {
      status: 500,
    });
  }
}
