const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
process.env.CLIENT_ORIGIN = "http://localhost:3000";
const app = require("../server");
const mail = require("../utils/mailer");
const { logOrderToSheet } = require("../utils/sheetsLogger");
const product = require("../../src/components/Shop/data/items.json")[0];
const order = {
  customerName: "<b>Demo</b>", customerEmail: "demo@example.com",
  phoneNumber: "+10000000000", deliveryAddress: "=1+1",
  items: [{ name: product.name, quantity: 2 }], total: product.price * 2,
};
let server, url, sent;
before(async () => {
  delete process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  mail.sendMail = async message => { sent = message; };
  server = app.listen(0, "127.0.0.1");
  await require("node:events").once(server, "listening");
  url = "http://127.0.0.1:" + server.address().port + "/api/orders/send-confirmation";
});
after(() => server.close());
const post = (changes, origin = "http://localhost:3000") => fetch(url, {
  method: "POST", headers: { "content-type": "application/json", origin },
  body: JSON.stringify({ ...order, ...changes }),
});

test("guest order uses catalog prices and escapes email HTML", async () => {
  assert.equal((await post({})).status, 200);
  assert.equal(sent.to.address, order.customerEmail);
  assert.match(sent.html, /&lt;b&gt;Demo&lt;\/b&gt;/);
  assert.ok(sent.html.includes(product.name));
});
test("rejects untrusted browser origins", async () => {
  assert.equal((await post({}, "https://example.org")).status, 403);
});
for (const [label, changes] of Object.entries({
  recipients: { customerEmail: "one@example.org,two@example.org" },
  price: { total: 1 },
  quantity: { items: [{ name: product.name, quantity: -1 }] },
  unknown: { items: [{ name: "unknown", quantity: 1 }] },
  malformed: { items: [null] },
})) {
  test("rejects " + label + " before sending", async () => {
    sent = undefined;
    assert.equal((await post(changes)).status, 400);
    assert.equal(sent, undefined);
  });
}
test("card placeholder sends nothing", async () => {
  sent = undefined;
  assert.equal((await post({ paymentMethod: "card" })).status, 200);
  assert.equal(sent, undefined);
});
test("SMTP failures stay private", async () => {
  mail.sendMail = async () => { throw Error("private detail"); };
  const response = await post({});
  assert.equal(response.status, 500);
  assert.doesNotMatch(await response.text(), /private detail/);
});
test("spreadsheet fields stay literal", async t => {
  process.env.GOOGLE_SHEETS_WEBHOOK_URL = "https://example.invalid/";
  let body;
  t.mock.method(global, "fetch", async (_, options) => {
    body = JSON.parse(options.body);
    return Response.json({ success: true });
  });
  await logOrderToSheet(order);
  assert.equal(body.deliveryAddress, "'=1+1");
  assert.equal(body.phoneNumber, "'" + order.phoneNumber);
});
test("limits repeated submissions", async () => {
  await post({});
  await post({});
  assert.equal((await post({})).status, 429);
});
