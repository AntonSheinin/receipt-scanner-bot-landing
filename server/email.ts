import nodemailer from 'nodemailer';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

// Configure Gmail SMTP (free option)
function createTransporter() {
  // Use Gmail SMTP or any other SMTP service
  return nodemailer.createTransporter({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER || process.env.SMTP_USER, // Your Gmail address
      pass: process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS, // Gmail App Password (not regular password)
    },
  });
}

export async function sendContactEmail(data: ContactFormData): Promise<boolean> {
  try {
    // If no email credentials are configured, log the message instead
    if (!process.env.GMAIL_USER && !process.env.SMTP_USER) {
      console.log('📧 Contact Form Submission:');
      console.log('Name:', data.name);
      console.log('Email:', data.email);
      console.log('Message:', data.message);
      console.log('---');
      return true; // Return success for development
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: process.env.GMAIL_USER || process.env.SMTP_USER,
      to: 'info@receiptscannerbot.com',
      subject: `Contact Form: Message from ${data.name}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${data.name}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Message:</strong></p>
        <p>${data.message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><small>Sent from Receipt Scanner Bot contact form</small></p>
      `,
      text: `
        New Contact Form Submission
        
        Name: ${data.name}
        Email: ${data.email}
        Message: ${data.message}
        
        Sent from Receipt Scanner Bot contact form
      `
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    // Log the message anyway for debugging
    console.log('📧 Failed Contact Form Submission:');
    console.log('Name:', data.name);
    console.log('Email:', data.email);  
    console.log('Message:', data.message);
    return false;
  }
}