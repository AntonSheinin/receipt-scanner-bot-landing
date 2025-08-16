# Email Setup for Contact Form

## Current Status
The contact form is configured to send emails to `info@receiptscannerbot.com` using Nodemailer with Gmail SMTP.

## For Production: Gmail SMTP Setup (Free Option)

To enable email sending in production, set these environment variables:

### Option 1: Gmail SMTP (Recommended - Free)
```bash
GMAIL_USER=your-gmail@gmail.com
GMAIL_APP_PASSWORD=your-16-character-app-password
```

### How to get Gmail App Password:
1. Enable 2-Factor Authentication on your Gmail account
2. Go to Google Account settings > Security > 2-Step Verification
3. At the bottom, click "App passwords"
4. Generate a new app password for "Mail"
5. Use this 16-character password (not your regular Gmail password)

### Option 2: Generic SMTP
```bash
SMTP_USER=your-email@domain.com
SMTP_PASS=your-password
```

## Development Mode
Without email credentials, the contact form will:
- Log submitted messages to the server console
- Still show success/error messages to users
- Validate form inputs properly

## Current Behavior
- Form validates all fields (name, email, message)
- Shows loading state while submitting
- Displays success/error toasts
- Clears form on successful submission
- Sends formatted emails to info@receiptscannerbot.com