const router = require("express").Router();
const catalog = require("../../src/components/Shop/data/items.json");
const transporter = require("../utils/mailer");
const { buildOrderConfirmationEmail } = require("../emails/orderConfirmationEmail");
const { logOrderToSheet } = require("../utils/sheetsLogger");

const validText = (v, max) => typeof v === "string" && v.trim() &&
  v.length <= max && !/[\p{Cc}]/u.test(v);

router.post("/send-confirmation", async (req, res) => {
  const { customerName, customerEmail, phoneNumber, deliveryAddress,
    items: lines, paymentMethod = "cod" } = req.body || {};
  const invalid = () => res.status(400).json({ error: "Invalid order data." });
  if (!validText(customerName, 100) || !validText(deliveryAddress, 500) ||
      !validText(phoneNumber, 32) || !/^\+?[\d ().-]+$/.test(phoneNumber) ||
      phoneNumber.replace(/\D/g, "").length < 8 ||
      !validText(customerEmail, 254) ||
      !/^[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(customerEmail) ||
      !Array.isArray(lines) || !lines.length || lines.length > catalog.length ||
      !["cod", "card"].includes(paymentMethod)) return invalid();

  const items = [];
  let total = 0;
  for (const line of lines) {
    const product = catalog.find(p => p.name === line?.name);
    if (!product || !Number.isSafeInteger(line.quantity) ||
        line.quantity < 1 || line.quantity > 999 ||
        items.some(i => i.name === product.name) ||
        (line.price !== undefined && line.price !== product.price)) return invalid();
    items.push({ name: product.name, price: product.price, quantity: line.quantity });
    total += product.price * line.quantity;
  }
  if (req.body.total !== undefined && req.body.total !== total) return invalid();
  if (paymentMethod === "card") {
    return res.json({ success: true, message: "Credit card checkout is coming soon." });
  }

  try {
    const store = process.env.STORE_NAME || "Maison Elite";
    await transporter.sendMail({
      from: { name: store, address: process.env.STORE_EMAIL },
      to: { address: customerEmail, name: "" },
      subject: "Your order confirmation - " + store,
      html: buildOrderConfirmationEmail({ customerName, items, total }),
    });
    void logOrderToSheet({ customerName, phoneNumber, customerEmail, deliveryAddress, items, total });
    return res.json({ success: true });
  } catch {
    return res.status(500).json({ error: "Failed to send confirmation email." });
  }
});

module.exports = router;
