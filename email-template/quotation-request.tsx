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

interface QuotationItem {
  title: string;
  specs?: Record<string, string | undefined>;
  brand?: string;
  quantity: number;
  totalWeight?: number | null;
}

/**
 * Returns the HTML body for the quotation request admin notification email.
 */
export const sendQuotationRequestEmailToAdmin = (
  fullName: string,
  phone: string,
  zipCode: string,
  items: QuotationItem[],
) => {
  const sanitizedData = {
    fullName: escapeHtml(fullName.trim()),
    phone: escapeHtml(phone.trim()),
    zipCode: escapeHtml(zipCode.trim()),
  };

  const totalWeight = items.reduce(
    (sum, item) => sum + (item.totalWeight || 0),
    0,
  );

  const totalQty = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const itemRows = items
    .map((item, index) => {
      const specEntries = Object.entries(item.specs || {})
        .filter(([, v]) => v)
        .map(
          ([k, v]) =>
            `<span style="color: #666;">${escapeHtml(k)}:</span> ${escapeHtml(v!)}`,
        )
        .join(" &nbsp;&middot;&nbsp; ");

      return `
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 12px 16px; color: #888; font-size: 13px; width: 30px; vertical-align: top;">
            ${index + 1}
          </td>
          <td style="padding: 12px 16px; vertical-align: top;">
            <div style="font-weight: 600; color: #222; font-size: 14px; margin-bottom: 4px;">
              ${escapeHtml(item.title)}
            </div>
            ${item.brand ? `<div style="font-size: 12px; color: #888; margin-bottom: 2px;">Brand: ${escapeHtml(item.brand)}</div>` : ""}
            ${specEntries ? `<div style="font-size: 12px; color: #555; line-height: 1.6;">${specEntries}</div>` : ""}
          </td>
          <td style="padding: 12px 16px; text-align: center; font-size: 14px; color: #333; vertical-align: top; white-space: nowrap;">
            ${item.quantity || 1}
          </td>
          <td style="padding: 12px 16px; text-align: right; font-size: 14px; color: #333; vertical-align: top; white-space: nowrap;">
            ${item.totalWeight != null ? item.totalWeight.toFixed(2) + " kg" : "--"}
          </td>
        </tr>
      `;
    })
    .join("");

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
            <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">

              <!-- Header -->
              <tr>
                <td style="background: linear-gradient(135deg, #E5383B 0%, #ba181b 100%); padding: 32px 40px; text-align: center;">
                  <h1 style="margin: 0; color: #ffffff; font-size: 22px; font-weight: 700; letter-spacing: 0.5px;">
                    A1 Steels
                  </h1>
                  <p style="margin: 8px 0 0; color: rgba(255,255,255,0.9); font-size: 13px; font-weight: 400;">
                    New Quotation Request Received
                  </p>
                </td>
              </tr>

              <!-- Body -->
              <tr>
                <td style="padding: 32px 40px;">

                  <!-- Greeting -->
                  <p style="margin: 0 0 24px; color: #333333; font-size: 15px; line-height: 1.6;">
                    A customer has submitted a quotation request from the A1 Steels website. Here are the details:
                  </p>

                  <!-- Customer Details Card -->
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #fafafa; border-radius: 6px; border: 1px solid #eee; margin-bottom: 28px;">
                    <tr>
                      <td style="padding: 14px 20px; border-bottom: 1px solid #eee; width: 130px;">
                        <span style="color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Full Name</span>
                      </td>
                      <td style="padding: 14px 20px; border-bottom: 1px solid #eee;">
                        <span style="color: #222; font-size: 15px; font-weight: 600;">${sanitizedData.fullName}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 14px 20px; border-bottom: 1px solid #eee;">
                        <span style="color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Phone</span>
                      </td>
                      <td style="padding: 14px 20px; border-bottom: 1px solid #eee;">
                        <span style="color: #222; font-size: 15px;">${sanitizedData.phone}</span>
                      </td>
                    </tr>
                    <tr>
                      <td style="padding: 14px 20px;">
                        <span style="color: #888; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">ZIP Code</span>
                      </td>
                      <td style="padding: 14px 20px;">
                        <span style="color: #222; font-size: 15px;">${sanitizedData.zipCode}</span>
                      </td>
                    </tr>
                  </table>

                  <!-- Items Section -->
                  <h3 style="margin: 0 0 12px; color: #333; font-size: 16px; font-weight: 600;">
                    Requested Items (${items.length})
                  </h3>

                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #eee; border-radius: 6px; overflow: hidden;">
                    <!-- Table Header -->
                    <tr style="background-color: #E5383B;">
                      <th style="padding: 10px 16px; text-align: left; color: #fff; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">#</th>
                      <th style="padding: 10px 16px; text-align: left; color: #fff; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Item</th>
                      <th style="padding: 10px 16px; text-align: center; color: #fff; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Qty</th>
                      <th style="padding: 10px 16px; text-align: right; color: #fff; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;">Weight</th>
                    </tr>
                    <!-- Items -->
                    ${itemRows}
                    <!-- Total Row -->
                    <tr style="background-color: #fafafa; border-top: 2px solid #E5383B;">
                      <td colspan="2" style="padding: 14px 16px; text-align: right; font-weight: 700; font-size: 14px; color: #333;">
                        Total
                      </td>
                      <td style="padding: 14px 16px; text-align: center; font-weight: 700; font-size: 14px; color: #333;">
                        ${totalQty}
                      </td>
                      <td style="padding: 14px 16px; text-align: right; font-weight: 700; font-size: 14px; color: #E5383B;">
                        ${totalWeight > 0 ? totalWeight.toFixed(2) + " kg" : "--"}
                      </td>
                    </tr>
                  </table>

                  <!-- CTA -->
                  <div style="margin-top: 28px; padding: 16px 20px; background-color: #fff8f8; border-left: 4px solid #E5383B; border-radius: 0 6px 6px 0;">
                    <p style="margin: 0; color: #555; font-size: 14px; line-height: 1.5;">
                      Please reach out to the customer at <strong style="color: #E5383B;">${sanitizedData.phone}</strong> to provide pricing and availability.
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
