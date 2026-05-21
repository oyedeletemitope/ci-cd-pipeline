const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Health check endpoint — used by Docker and monitoring tools
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to the CI/CD Demo API',
    version: '1.0.0',
    endpoints: ['/health', '/api/items'],
  });
});

// Items resource — simple in-memory CRUD
let items = [
  { id: 1, name: 'Item One' },
  { id: 2, name: 'Item Two' },
];

app.get('/api/items', (req, res) => {
  res.status(200).json({ data: items });
});

app.get('/api/items/:id', (req, res) => {
  const item = items.find((i) => i.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ error: 'Item not found' });
  res.status(200).json({ data: item });
});

app.post('/api/items', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  const newItem = { id: items.length + 1, name };
  items.push(newItem);
  res.status(201).json({ data: newItem });
});

app.delete('/api/items/:id', (req, res) => {
  const index = items.findIndex((i) => i.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Item not found' });
  items.splice(index, 1);
  res.status(200).json({ message: 'Item deleted' });
});

// Only start listening when this file is run directly (not during tests)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;
