import express from 'express';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 5000;

const distPath = fileURLToPath(new URL('../../dist', import.meta.url));

app.use(express.json());
app.use(express.static(distPath));

let cloudData = [];

app.get('/api/data', (req, res) => {
  res.json(cloudData);
});

app.post('/api/data', (req, res) => {
  const entry = {
    id: Date.now(),
    text: req.body.text
  };
  cloudData.push(entry);
  res.status(201).json(entry);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});