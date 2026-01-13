/**
 * Escapes HTML special characters to prevent XSS
 */
function escapeHtml(str: string): string {
  return str.replace(/[&<>'"`=\/]/g, (char) => {
    const escapeMap: { [key: string]: string } = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
      "`": "&#96;",
      "=": "&#61;",
      "/": "&#47;",
    };
    return escapeMap[char] || char;
  });
}

/**
 * Returns the HTML body for the contact confirmation email.
 * @param name The recipient's first name.
 */
export function sendEmailToUser(name: string): string {
  const safeName = escapeHtml(name.trim() || "");
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thank You from Webomindapps</title>
  <style>
    body { font-family: Arial, sans-serif; color: #333; line-height: 1.6; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .btn { display: inline-block; padding: 10px 20px; background-color: #0073e6; color: #fff; text-decoration: none; border-radius: 4px; }
  </style>
</head>
<body>
  <div class="container">
    <p>Hi ${safeName},</p>
    <p>Thank you for getting in touch with us through the <strong>Witzo website</strong>. We’ve received your details and appreciate your interest in our AI solutions.</p>
    <p>Our team is currently reviewing your request and will get back to you shortly to assist further. In the meantime, if you have any questions or need immediate support, feel free to reply to this email.</p> 
     <p>We look forward to connecting with you soon!</p>
    <hr />
    <footer>
      <p>Warm regards,<br/>
      <strong>The Witzo Team</strong><br/>
      <p class="font-style: italic;">Powered by Webomindapps<br/>
     
      </p>
    </footer>
  </div>
</body>
</html>`;
}

/**
 * Returns the HTML body for the admin notification email.
 * @param data The sanitized contact form data.
 */
export const sendEmailToAdmin = (
  fullName: string,

  email: string,
  phone: string,
  message: string,
) => {
  const sanitizedData = {
    fullName: escapeHtml(fullName.trim()),

    email: escapeHtml(email.trim()),
    phone: escapeHtml(phone.trim()),
    message: escapeHtml(message.trim()),
  };

  return `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Demo Request</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px; background-color: #f5f5f5; border: 1px solid #ddd;"><strong>Name:</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${sanitizedData.fullName}</td>
            </tr>
            <tr>
              <td style="padding: 8px; background-color: #f5f5f5; border: 1px solid #ddd;"><strong>Email:</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${sanitizedData.email}</td>
            </tr>
            <tr>
              <td style="padding: 8px; background-color: #f5f5f5; border: 1px solid #ddd;"><strong>Phone:</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${sanitizedData.phone}</td>
            </tr>
           
            <tr>
              <td style="padding: 8px; background-color: #f5f5f5; border: 1px solid #ddd; vertical-align: top;"><strong>Message:</strong></td>
              <td style="padding: 8px; border: 1px solid #ddd;">${sanitizedData.message.replace(/\n/g, "<br>")}</td>
            </tr>
          </table>
        </div>
      `;
};
