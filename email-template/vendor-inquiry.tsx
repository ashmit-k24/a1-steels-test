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
 * Returns the HTML body for the vendor/dealer inquiry admin notification email.
 */
export const sendVendorInquiryEmailToAdmin = (
  dealerName: string,
  mobile: string,
  city: string,
  gst?: string,
) => {
  const sanitizedData = {
    dealerName: escapeHtml(dealerName.trim()),
    mobile: escapeHtml(mobile.trim()),
    city: escapeHtml(city.trim()),
    gst: gst ? escapeHtml(gst.trim()) : null,
  };

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    </head>
    <body style="margin: 0; padding: 0; background-color: #f4f4f7; font-family: 'Segoe UI', Arial, sans-serif;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f7; padding: 40px 0;">
        <tr>
          <td align="center">
            <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">

              <!-- Header -->
              <tr>
                <td style="background: linear-gradient(135deg, #E5383B 0%, #ba181b 100%); padding: 32px 40px; text-align: center;">
                  <h1 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 700; letter-spacing: 0.5px;">
                    A1 Steels
                  </h1>
                  <p style="margin: 8px 0 0; color: rgba(255,255,255,0.9); font-size: 13px; font-weight: 400;">
                    New Dealer Inquiry Received
                  </p>
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td style="padding: 32px 40px;">

                  <!-- Greeting -->
                  <p style="margin: 0 0 24px; color: #333333; font-size: 15px; line-height: 1.6;">
                    A new dealer has expressed interest in partnering with A1 Steels. Here are the details:
                  </p>

                  <!-- Details Card -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #fafafa; border-radius: 6px; border: 1px solid #eee;">

                    <tr>
                      <td style="padding: 14px 20px; border-bottom: 1px solid #eee; width: 140px;">
                        <span style="color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Dealer Name</span>
                      </td>
                      <td style="padding: 14px 20px; border-bottom: 1px solid #eee;">
                        <span style="color: #222; font-size: 15px; font-weight: 600;">${sanitizedData.dealerName}</span>
                      </td>
                    </tr>

                    <tr>
                      <td style="padding: 14px 20px; border-bottom: 1px solid #eee;">
                        <span style="color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Mobile Number</span>
                      </td>
                      <td style="padding: 14px 20px; border-bottom: 1px solid #eee;">
                        <span style="color: #222; font-size: 15px;">+91 ${sanitizedData.mobile}</span>
                      </td>
                    </tr>

                    <tr>
                      <td style="padding: 14px 20px; border-bottom: ${sanitizedData.gst ? "1px solid #eee" : "none"};">
                        <span style="color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">City</span>
                      </td>
                      <td style="padding: 14px 20px; border-bottom: ${sanitizedData.gst ? "1px solid #eee" : "none"};">
                        <span style="color: #222; font-size: 15px;">${sanitizedData.city}</span>
                      </td>
                    </tr>

                    ${
                      sanitizedData.gst
                        ? `
                    <tr>
                      <td style="padding: 14px 20px;">
                        <span style="color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">GST Number</span>
                      </td>
                      <td style="padding: 14px 20px;">
                        <span style="color: #222; font-size: 15px; font-family: 'Courier New', monospace;">${sanitizedData.gst}</span>
                      </td>
                    </tr>
                    `
                        : ""
                    }

                  </table>

                  <!-- CTA -->
                  <div style="margin-top: 28px; padding: 16px 20px; background-color: #fff8f8; border-left: 4px solid #E5383B; border-radius: 0 6px 6px 0;">
                    <p style="margin: 0; color: #555; font-size: 14px; line-height: 1.5;">
                      Please reach out to the dealer at <strong style="color: #E5383B;">+91 ${sanitizedData.mobile}</strong> to discuss the partnership opportunity.
                    </p>
                  </div>

                </td>
              </tr>

              <!-- Footer -->
              <tr>
                <td style="padding: 24px 40px; background-color: #fafafa; border-top: 1px solid #eee; text-align: center;">
                  <p style="margin: 0; color: #999; font-size: 12px; line-height: 1.5;">
                    This is an automated notification from the A1 Steels website.<br />
                    &copy; ${new Date().getFullYear()} A1 Steels. All rights reserved.
                  </p>
                </td>
              </tr>

            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
};
