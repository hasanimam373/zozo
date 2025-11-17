const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve static frontend files from the project root
app.use(express.static(path.join(__dirname)));

function readProducts(callback) {
  const fp = path.join(__dirname, 'products.json');
  fs.readFile(fp, 'utf8', (err, data) => {
    if (err) return callback(err);
    try {
      const products = JSON.parse(data);
      callback(null, products);
    } catch (e) {
      callback(e);
    }
  });
}

app.get('/api/products', (req, res) => {
  readProducts((err, products) => {
    if (err) return res.status(500).json({ error: 'failed reading products' });
    res.json(products);
  });
});

app.get('/api/search', (req, res) => {
  const q = (req.query.q || '').toLowerCase().trim();
  readProducts((err, products) => {
    if (err) return res.status(500).json({ error: 'failed reading products' });
    if (!q) return res.json(products);
    const filtered = products.filter(p => {
      return (p.name && p.name.toLowerCase().includes(q)) ||
             (p.description && p.description.toLowerCase().includes(q)) ||
             (p.category && p.category.toLowerCase().includes(q));
    });
    res.json(filtered);
  });
});

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
