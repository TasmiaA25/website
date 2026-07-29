const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ORDERS_FILE = path.join(__dirname, 'orders.json');

app.use(express.json());
app.use(express.static(__dirname));

function readOrders() {
  try {
    if (!fs.existsSync(ORDERS_FILE)) return [];
    const data = fs.readFileSync(ORDERS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function writeOrders(orders) {
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2), 'utf-8');
}

app.post('/api/orders', (req, res) => {
  const { name, phone, district, address, variant, payment, quantity, unitPrice, deliveryFee, total } = req.body;

  if (!name || !phone || !district || !address || !variant || !payment || !quantity) {
    return res.status(400).json({ success: false, message: 'Missing required fields.' });
  }

  const order = {
    id: 'ORD-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase(),
    name,
    phone,
    district,
    address,
    variant,
    payment,
    quantity: Number(quantity),
    unitPrice: Number(unitPrice),
    deliveryFee: Number(deliveryFee),
    total: Number(total),
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  const orders = readOrders();
  orders.push(order);
  writeOrders(orders);

  console.log(`\n=== NEW ORDER ===`);
  console.log(`ID:       ${order.id}`);
  console.log(`Name:     ${order.name}`);
  console.log(`Phone:    ${order.phone}`);
  console.log(`District: ${order.district}`);
  console.log(`Variant:  ${order.variant}`);
  console.log(`Payment:  ${order.payment}`);
  console.log(`Qty:      ${order.quantity}`);
  console.log(`Total:    ৳${order.total}`);
  console.log(`Time:     ${order.createdAt}`);
  console.log(`=================\n`);

  res.json({ success: true, message: 'Order received!', orderId: order.id });
});

app.get('/api/orders', (req, res) => {
  const orders = readOrders();
  res.json({ success: true, count: orders.length, orders });
});

app.listen(PORT, () => {
  console.log(`\n  🚀  CHRONO Watch Store server running`);
  console.log(`  🌐  http://localhost:${PORT}`);
  console.log(`  📁  Orders saved to: ${ORDERS_FILE}\n`);
});
