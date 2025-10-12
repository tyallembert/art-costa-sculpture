'use server';

import nodemailer from 'nodemailer';

export async function sendContactEmail(formData: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  subject: string;
  projectDescription: string;
}) {
  const { firstName, lastName, email, phone, subject, projectDescription } = formData;

  try {
    // ✅ Create transporter
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465, // true for 465, false for 587
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // ✅ Construct email
    const htmlBody = `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${firstName} ${lastName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Subject:</strong> ${subject}</p>
      <p><strong>Project Description:</strong></p>
      <p>${projectDescription}</p>
    `;

    // ✅ Send email
    await transporter.sendMail({
      from: `"Art Costa Contact" <${process.env.SMTP_USER}>`,
      to: 'adminemail@gmail.com',
      replyTo: email,
      subject: `New Inquiry: ${subject}`,
      html: htmlBody,
    });

    return { success: true, message: 'Email sent successfully!' };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, message: 'Failed to send email. Please try again later.' };
  }
}
