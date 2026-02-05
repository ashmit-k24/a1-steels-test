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

interface CalculatorItem {
  title: string;
  subtitle?: string;
  quantity: number;
  totalWeightKg?: number;
}

/**
 * Returns the HTML body for the calculator quotation admin notification email.
 */
export const sendQuotationEmailToAdmin = (
  fullName: string,
  phone: string,
  zipCode: string,
  items: CalculatorItem[],
) => {
  const sanitizedData = {
    fullName: escapeHtml(fullName.trim()),
    phone: escapeHtml(phone.trim()),
    zipCode: escapeHtml(zipCode.trim()),
  };

  // Calculate total weight
  const totalWeight = items.reduce(
    (sum, item) => sum + (item.totalWeightKg || 0),
    0,
  );

  // Generate items table rows
  const itemsRows = items
    .map(
      (item) => `
            <tr>
              <td style="padding: 8px; border: 1px solid #ddd;">${escapeHtml(item.title)}</td>
              <td style="padding: 8px; border: 1px solid #ddd;">${item.subtitle ? escapeHtml(item.subtitle) : "--"}</td>
              <td style="padding: 8px; border: 1px solid #ddd; text-align: center;">${item.quantity}</td>
              <td style="padding: 8px; border: 1px solid #ddd; text-align: right;">${item.totalWeightKg != null ? item.totalWeightKg.toFixed(2) + " kg" : "--"}</td>
            </tr>
          `,
    )
    .join("");

  return `
        <div style="font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto;">
          <h2 style="color: #e5383b;">New Calculator Quotation Request</h2>

          <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px; margin-bottom: 20px;">
            <h3 style="color: #333; margin-top: 0;">Customer Details</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 8px; background-color: #fff; border: 1px solid #ddd; width: 150px;"><strong>Full Name:</strong></td>
                <td style="padding: 8px; background-color: #fff; border: 1px solid #ddd;">${sanitizedData.fullName}</td>
              </tr>
              <tr>
                <td style="padding: 8px; background-color: #fff; border: 1px solid #ddd;"><strong>Phone:</strong></td>
                <td style="padding: 8px; background-color: #fff; border: 1px solid #ddd;">${sanitizedData.phone}</td>
              </tr>
              <tr>
                <td style="padding: 8px; background-color: #fff; border: 1px solid #ddd;"><strong>Zip Code:</strong></td>
                <td style="padding: 8px; background-color: #fff; border: 1px solid #ddd;">${sanitizedData.zipCode}</td>
              </tr>
            </table>
          </div>

          <div style="margin-bottom: 20px;">
            <h3 style="color: #333;">Requested Items</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="background-color: #e5383b; color: white;">
                  <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Title</th>
                  <th style="padding: 10px; border: 1px solid #ddd; text-align: left;">Details</th>
                  <th style="padding: 10px; border: 1px solid #ddd; text-align: center;">Qty</th>
                  <th style="padding: 10px; border: 1px solid #ddd; text-align: right;">Total Weight</th>
                </tr>
              </thead>
              <tbody>
                ${itemsRows}
                <tr style="background-color: #f5f5f5; font-weight: bold;">
                  <td colspan="3" style="padding: 10px; border: 1px solid #ddd; text-align: right;">Total Weight:</td>
                  <td style="padding: 10px; border: 1px solid #ddd; text-align: right;">${totalWeight.toFixed(2)} kg</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
            <p style="color: #666; font-size: 12px; margin: 0;">
              This email was generated from the A1 Steels Weight Calculator.<br/>
              Please respond to the customer at their phone number: ${sanitizedData.phone}
            </p>
          </div>
        </div>
      `;
};
