// Vercel serverless function for sending emails
export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const { name, email, message, honeypot } = req.body;

    // Honeypot spam protection
    if (honeypot) {
      return res.status(400).json({ message: 'Spam detected' });
    }

    // Validate required fields
    if (!name || !email || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: 'Invalid email format' });
    }

    // For now, we'll use a simple email service
    // In production, you would integrate with SendGrid, Nodemailer, or similar
    const emailData = {
      to: process.env.CONTACT_EMAIL || 'your-email@example.com',
      from: email,
      subject: `New Contact Form Submission from ${name}`,
      text: `
        Name: ${name}
        Email: ${email}
        Message: ${message}

        Sent from your portfolio contact form.
      `,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><em>Sent from your portfolio contact form.</em></p>
      `
    };

    // Here you would integrate with your email service
    // For example, with SendGrid:
    /*
    const sgMail = require('@sendgrid/mail');
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);

    await sgMail.send(emailData);
    */

    // For now, we'll just log the email data
    console.log('Email would be sent:', emailData);

    // Simulate email sending delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return res.status(200).json({
      message: 'Message sent successfully!',
      success: true
    });

  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({
      message: 'Failed to send message. Please try again.',
      success: false
    });
  }
}
