const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const app = express();
const PORT = process.env.PORT || 3001;

const DB_FILE = path.join(__dirname, 'db.json');

app.use(bodyParser.json({ limit: '10mb' }));
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Ensure db file exists
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({}), 'utf8');
}

app.post('/api/share', (req, res) => {
  try {
    const payload = req.body;
    const id = Date.now().toString(36);
    const dbRaw = fs.readFileSync(DB_FILE, 'utf8');
    const db = dbRaw ? JSON.parse(dbRaw) : {};
    db[id] = payload;
    fs.writeFileSync(DB_FILE, JSON.stringify(db), 'utf8');
    res.json({ id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'failed to store' });
  }
});

app.get('/api/share/:id', (req, res) => {
  try {
    const id = req.params.id;
    const dbRaw = fs.readFileSync(DB_FILE, 'utf8');
    const db = dbRaw ? JSON.parse(dbRaw) : {};
    if (!db[id]) return res.status(404).json({ error: 'not found' });
    res.json(db[id]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'failed to read' });
  }
});

app.listen(PORT, () => {
  console.log(`Share server listening on ${PORT}`);
});
