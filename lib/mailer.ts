import nodemailer from "nodemailer";

interface EmailPayload {
  name: string;
  email: string;
  message: string;
  createdAt: Date;
}

export function isEmailConfigured(): boolean {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  return Boolean(user && pass);
}

export async function sendContactEmail(payload: EmailPayload): Promise<{ success: boolean; error?: string }> {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || "ksaheem7055@gmail.com";
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = parseInt(process.env.SMTP_PORT || "465", 10);
  const isSecure = smtpPort === 465;

  if (!isEmailConfigured()) {
    console.warn(
      "Email notification not sent: SMTP_USER and SMTP_PASS are not configured in environment variables. Configure them in .env.local to receive email alerts."
    );
    return {
      success: false,
      error: "SMTP credentials not configured in environment variables.",
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: isSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const formattedDate = payload.createdAt.toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "medium",
      timeZone: "Asia/Kolkata",
    });

    const mailOptions = {
      from: `"Portfolio Contact Form" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: payload.email,
      subject: `⚡ New Message from ${payload.name} via Portfolio`,
      text: `You received a new message from your portfolio website!\n\nName: ${payload.name}\nEmail: ${payload.email}\nDate: ${formattedDate} (IST)\n\nMessage:\n${payload.message}\n\n---\nYou can reply directly to this email to respond to ${payload.name}.`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f4f4f7; margin: 0; padding: 20px; color: #1f2937; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 8px; border: 1px solid #e5e7eb; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.05); }
            .header { background-color: #0e1116; padding: 24px; color: #ffffff; border-bottom: 2px solid #d97706; }
            .header h2 { margin: 0; font-size: 20px; font-weight: 600; }
            .header p { margin: 4px 0 0; font-size: 12px; color: #9ca3af; font-family: monospace; }
            .content { padding: 24px; }
            .field-group { margin-bottom: 16px; }
            .field-label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.05em; color: #6b7280; font-weight: 600; font-family: monospace; }
            .field-value { font-size: 15px; color: #111827; margin-top: 4px; font-weight: 500; }
            .message-box { background-color: #f9fafb; border: 1px solid #e5e7eb; border-left: 3px solid #d97706; border-radius: 4px; padding: 16px; margin-top: 16px; font-size: 14px; line-height: 1.6; color: #374151; white-space: pre-wrap; }
            .footer { background-color: #f9fafb; padding: 16px 24px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280; text-align: center; }
            .reply-btn { display: inline-block; margin-top: 20px; padding: 10px 20px; background-color: #0e1116; color: #ffffff !important; text-decoration: none; border-radius: 6px; font-size: 13px; font-weight: 600; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h2>New Portfolio Inquiry</h2>
              <p>PORTFOLIO TRANSMISSION // KHAN SAHEEM</p>
            </div>
            <div class="content">
              <div class="field-group">
                <div class="field-label">Sender Name</div>
                <div class="field-value">${payload.name}</div>
              </div>
              <div class="field-group">
                <div class="field-label">Sender Email</div>
                <div class="field-value"><a href="mailto:${payload.email}" style="color: #d97706; text-decoration: none;">${payload.email}</a></div>
              </div>
              <div class="field-group">
                <div class="field-label">Timestamp</div>
                <div class="field-value" style="font-size: 13px; color: #6b7280;">${formattedDate} (IST)</div>
              </div>
              <div class="field-group">
                <div class="field-label">Message Content</div>
                <div class="message-box">${payload.message.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
              </div>
              <div>
                <a href="mailto:${payload.email}?subject=Re:%20Inquiry%20from%20Portfolio" class="reply-btn">Reply to ${payload.name}</a>
              </div>
            </div>
            <div class="footer">
              This email was automatically generated by your portfolio contact form at khansaheem.dev
            </div>
          </div>
        </body>
        </html>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Contact email sent successfully: Message ID", info.messageId);
    return { success: true };
  } catch (error) {
    console.error("Error sending contact email notification:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown email error",
    };
  }
}
