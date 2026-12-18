import api from "./api";

export async function sendOrderConfirmationEmail({
  customerName,
  customerEmail,
  phoneNumber,
  deliveryAddress,
  items,
  total,
  paymentMethod,
}) {
  const { data } = await api.post("/orders/send-confirmation", {
    customerName, customerEmail, phoneNumber, deliveryAddress, paymentMethod,
    items: items.map(({ name, quantity, price }) => ({ name, quantity, price })),
    total,
  });
  if (data?.success !== true) throw new Error("Order was not confirmed.");
}
