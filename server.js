const express = require('express');
const path = require('path');
const store = require('./lib/store');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const orders = store.collection('orders');

const SEED = [
  { customer_name: 'Alice Mwangi', table_number: 4, dishes: ['Ugali and Sukuma Wiki', 'Chips Masala'], total: 650, status: 'pending' },
  { customer_name: 'Bob Kamau', table_number: 7, dishes: ['Nyama Choma', 'Beef Pilau'], total: 1250, status: 'preparing' },
  { customer_name: 'Carol Wanjiku', table_number: 2, dishes: ['Beef Pilau', 'Chips Masala', 'Ugali and Sukuma Wiki'], total: 1100, status: 'served' }
];

async function start() {
  await orders.init(SEED);

  app.get('/api/health', async (req, res) => {
    try {
      const rows = await orders.list();
      const ok = rows && rows.length > 0;
      res.json({ ok });
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/orders', async (req, res) => {
    try {
      const items = await orders.list();
      res.status(200).json({ ok: true, items });
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/orders', async (req, res) => {
    try {
      const { customer_name, table_number, dishes, total } = req.body;
      if (!customer_name || !table_number || !dishes || !total) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
      const item = { customer_name, table_number, dishes, total, status: 'pending' };
      const created = await orders.create(item);
      res.status(201).json(created);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/orders/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const order = await orders.get(id);
      if (!order) return res.status(404).json({ error: 'order not found' });
      res.status(200).json(order);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.patch('/api/orders/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const { status } = req.body;
      if (!status) return res.status(400).json({ error: 'Missing required field: status' });
      const updated = await orders.update(id, { status });
      if (!updated) return res.status(404).json({ error: 'order not found' });
      res.status(200).json(updated);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.delete('/api/orders/:id', async (req, res) => {
    try {
      const id = Number(req.params.id);
      const deleted = await orders.remove(id);
      if (!deleted) return res.status(404).json({ error: 'order not found' });
      res.status(204).send();
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.all('/api/*', (req, res) => {
    res.status(404).json({ error: 'not found' });
  });

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

// Safety net added by Agent Bera: a throwing handler must not kill the app.
process.on('unhandledRejection', (e) => { console.error('[unhandledRejection]', e && e.message); });
