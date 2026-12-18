const escape = value => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

const formatCurrency = (amount) =>
  new Intl.NumberFormat("fr-MA", {
    currency: "MAD",
    style: "currency",
  }).format(Number(amount || 0));

function buildOrderConfirmationEmail({ customerName, items, total }) {
  const storeName = process.env.STORE_NAME || "Maison Elite";
  const orderDate = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date());

  const itemsRows = items
    .map((item) => {
      const lineSubtotal = Number(item.price || 0) * Number(item.quantity || 0);

      return `
        <tr>
          <td style="padding:16px 12px;border-bottom:1px solid #D9DEE8;vertical-align:top;">
            <p style="margin:0;font-size:15px;font-weight:600;color:#1F2933;">${escape(item.name)}</p>
            <p style="margin:4px 0 0;font-size:13px;color:#667085;">Quantity: ${Number(item.quantity || 0)}</p>
          </td>
          <td style="padding:16px 12px;border-bottom:1px solid #D9DEE8;text-align:right;vertical-align:top;white-space:nowrap;">
            <p style="margin:0;font-size:14px;color:#667085;">${formatCurrency(item.price)}</p>
          </td>
          <td style="padding:16px 12px;border-bottom:1px solid #D9DEE8;text-align:right;vertical-align:top;white-space:nowrap;">
            <p style="margin:0;font-size:15px;font-weight:700;color:#15803d;">${formatCurrency(lineSubtotal)}</p>
          </td>
        </tr>
      `;
    })
    .join("");

  const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light" />
    <meta name="supported-color-schemes" content="light" />
    <title>Order Confirmation</title>
  </head>
  <body style="margin:0;padding:0;background-color:#F8F9FA;font-family:Arial, Helvetica, sans-serif;">

    <!-- Preheader (hidden preview text in inbox) -->
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">
      Your order has been confirmed — thank you for shopping with ${escape(storeName)}!
      &zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F8F9FA;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;box-shadow:0 12px 30px rgba(43,45,66,0.1);border:1px solid #D9DEE8;">

            <!-- Order heading -->
            <tr>
              <td style="background-color:#FFFFFF;padding:36px 32px 24px;text-align:center;border-bottom:1px solid #D9DEE8;">

                <p style="margin:0;font-size:12px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#15803d;">
                  Order Confirmation
                </p>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:32px;">

                <!-- Confirmed badge -->
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin:0 0 20px;">
                  <tr>
                    <td style="background-color:rgba(21,128,61,0.08);border-radius:999px;padding:6px 14px;">
                      <span style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#15803d;">
                        ✓ Order Confirmed
                      </span>
                    </td>
                  </tr>
                </table>

                <h1 style="margin:0 0 8px;font-size:22px;color:#1F2933;">Thank you, ${escape(customerName)}!</h1>
                <p style="margin:0 0 4px;font-size:14px;color:#667085;line-height:1.6;">
                  Your order has been received and is being processed. Here's a summary of your purchase.
                </p>
                <p style="margin:0 0 24px;font-size:12px;color:#98A2B3;">
                  Order date: ${orderDate}
                </p>

                <!-- Items table -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;border-collapse:collapse;">
                  <tr>
                    <th align="left" style="padding:0 12px 10px 12px;border-bottom:1px solid #D9DEE8;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#667085;">Item</th>
                    <th align="right" style="padding:0 12px 10px 12px;border-bottom:1px solid #D9DEE8;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#667085;">Unit Price</th>
                    <th align="right" style="padding:0 12px 10px 12px;border-bottom:1px solid #D9DEE8;font-size:12px;text-transform:uppercase;letter-spacing:0.08em;color:#667085;">Subtotal</th>
                  </tr>
                  ${itemsRows}
                </table>

                <!-- Total -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#EEF1F5;border-radius:10px;border:1px solid #D9DEE8;">
                  <tr>
                    <td style="padding:16px 18px;">
                      <span style="font-size:16px;font-weight:700;color:#1F2933;">Total</span>
                    </td>
                    <td style="padding:16px 18px;text-align:right;">
                      <span style="font-size:22px;font-weight:800;color:#15803d;">${formatCurrency(total)}</span>
                    </td>
                  </tr>
                </table>

                <p style="margin:28px 0 0;font-size:13px;color:#667085;line-height:1.6;">
                  We'll notify you once your order has shipped. If you have any questions, feel free to reach out through our support channels.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:22px 32px;background-color:#F8F9FA;text-align:center;border-top:1px solid #D9DEE8;">
                <p style="margin:0;font-size:12px;color:#98A2B3;font-style:italic;">
                  This is an automated message — please do not reply to this email.
                </p>
                <p style="margin:8px 0 0;font-size:12px;color:#98A2B3;">
                  © ${new Date().getFullYear()} ${escape(storeName)}. All rights reserved.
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

  return html;
}

module.exports = { buildOrderConfirmationEmail };