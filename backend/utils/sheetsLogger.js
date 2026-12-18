async function logOrderToSheet({
  customerName,
  phoneNumber,
  customerEmail,
  deliveryAddress,
  items,
  total,
}) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (!webhookUrl?.startsWith("https://")) {
    return;
  }

  const cell = value => /^\s*[=+@-]/.test(value) ? "'" + value : value;
  const productsSummary = items
    .map((item) => `${item.name} x${item.quantity}`)
    .join(", ");

  const itemsJson = JSON.stringify(
    items.map((item) => ({
      name: item.name,
      quantity: item.quantity,
      price: item.price,
    }))
  );

  try {
    const response = await fetch(webhookUrl, {
      signal: AbortSignal.timeout(8000),
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName: cell(customerName),
        phoneNumber: cell(phoneNumber),
        customerEmail: cell(customerEmail),
        deliveryAddress: cell(deliveryAddress),
        productsSummary,
        itemsJson,
        total,
      }),
    });

    const result = await response.json();
    if (!result.success) {
      console.error("Google Sheets logging returned an error.");
    }
  } catch {
    console.error("Failed to log order to Google Sheets.");
  }
}

module.exports = { logOrderToSheet };